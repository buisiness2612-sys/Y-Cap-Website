import test from 'node:test'
import assert from 'node:assert/strict'
import { handleContact } from '../worker/contact.mjs'
const origin='https://example.invalid'
const config={
  CONTACT_ENABLED:'true',CONTACT_ORIGIN:origin,TURNSTILE_SITE_KEY:'test-public',
  TURNSTILE_SECRET_KEY:'test-only',CONTACT_TOKEN:'test-only',CONTACT_WEBHOOK:'https://receiver.invalid/inbox'
}
const good={name:'Test',email:'test@example.invalid',service:'orientatie',token:'sample',website:''}
function request(body=good,headers={}){
  return new Request(origin+'/api/contact',{method:'POST',headers:{'content-type':'application/json',origin,...headers},body:JSON.stringify(body)})
}
test('Geen verzending zonder een complete configuratie of geldige aanvraag',async()=>{
  let calls=0
  const stop=async()=>{calls++;throw Error('Geen netwerk verwacht')}
  for(const [req,env,status] of [
    [request(),{},503],[request(),{...config,CONTACT_ORIGIN:'https://other.invalid'},503],
    [request(),{...config,CONTACT_WEBHOOK:'http://receiver.invalid'},503],
    [request(good,{origin:'https://other.invalid'}),config,403],
    [request(good,{'content-type':'text/plain'}),config,415],
    [request({...good,website:'spam'}),config,422],[request({...good,token:''}),config,422],
    [request({...good,company:'x'.repeat(13000)}),config,400]
  ]){
    const response=await handleContact(req,env,stop)
    assert.equal(response.status,status)
    assert.equal((await response.json()).received,false)
  }
  assert.equal(calls,0)
})
test('Alleen correcte Turnstile-bevestiging en expliciete ontvangst geven succes',async()=>{
  const ok={success:true,hostname:'example.invalid',action:'kennismaking'}
  for(const [captcha,received,status] of [
    [{...ok,action:'other'},true,403],[{...ok,hostname:'other.invalid'},true,403],
    [{...ok,success:false},true,403],[ok,false,502],[ok,true,201]
  ]){
    const calls=[]
    const response=await handleContact(request({...good,extra:'test'}),config,async(url,options)=>{
      calls.push({url,options})
      return Response.json(calls.length===1?captcha:{received})
    })
    assert.equal(response.status,status)
    assert.equal((await response.json()).received,status===201)
    assert.equal(calls.length,status===403?1:2)
    if(calls.length===2){
      const {contact}=JSON.parse(calls[1].options.body)
      assert.equal(contact.extra,undefined)
      assert.equal(contact.token,undefined)
      assert.equal(contact.website,undefined)
    }
  }
})
