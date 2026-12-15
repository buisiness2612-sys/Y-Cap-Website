import { validate } from '../src/validation.mjs'

function json(data,status=200){
  return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
}

function enabledFor(env,origin){
  if(env.CONTACT_ENABLED!=='true'||env.CONTACT_ORIGIN!==origin||!origin.startsWith('https://')||
     !env.TURNSTILE_SITE_KEY||!env.TURNSTILE_SECRET_KEY||!env.CONTACT_TOKEN||!env.CONTACT_WEBHOOK)return false
  try{
    const url=new URL(env.CONTACT_WEBHOOK)
    return url.protocol==='https:' && url.origin!==origin && !url.username && !url.password
  } catch{return false}
}

async function smallBody(request){
  const maxBytes=12288
  if(!request.body||Number(request.headers.get('content-length'))>maxBytes)return null
  const reader=request.body.getReader()
  const decoder=new TextDecoder('utf-8',{fatal:true})
  let bytes=0,txt=''
  while(true){
    const chunk=await reader.read()
    if(chunk.done)break
    bytes+=chunk.value.byteLength
    if(bytes>maxBytes){await reader.cancel();return null}
    txt+=decoder.decode(chunk.value,{stream:true})
  }
  return JSON.parse(txt+decoder.decode())
}

async function handleContact(request,env,network=fetch){
  const {origin,hostname,pathname}=new URL(request.url)
  const enabled=enabledFor(env,origin)
  if(pathname==='/api/contact/config'&&request.method==='GET'){
    return json(enabled?{enabled,siteKey:env.TURNSTILE_SITE_KEY}:{enabled:false})
  }
  if(pathname!=='/api/contact')return json({received:false},404)
  if(request.method!=='POST')return json({received:false},405)
  if(!enabled)return json({received:false},503)
  if(request.headers.get('origin')!==origin)return json({received:false},403)
  if(!/^application\/json(\s*;|$)/i.test(request.headers.get('content-type')||''))return json({received:false},415)
  let input
  try{input=await smallBody(request)}catch{return json({received:false},400)}
  if(!input||typeof input!=='object'||Array.isArray(input))return json({received:false},400)
  const {values,ok}=validate(input)
  if(!ok||typeof input.token!=='string'||!input.token||input.token.length>2048)return json({received:false},422)
  try {
    const verification=await network('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({secret:env.TURNSTILE_SECRET_KEY,response:input.token}),
      redirect:'error',signal:AbortSignal.timeout(6000)
    })
    if(!verification.ok)return json({received:false},502)
    const result=await verification.json()
    if(result.success!==true||result.hostname!==hostname||result.action!=='kennismaking')
      return json({received:false},403)
    const delivery=await network(env.CONTACT_WEBHOOK,{
      method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.CONTACT_TOKEN},
      body:JSON.stringify({type:'kennismaking',contact:values}),
      redirect:'error',signal:AbortSignal.timeout(8000)
    })
    if(!delivery.ok||!delivery.headers.get('content-type')?.includes('application/json')||
        (await delivery.json()).received!==true)return json({received:false},502)
    return json({received:true},201)
  } catch{return json({received:false},502)}
}

export { handleContact, enabledFor }
