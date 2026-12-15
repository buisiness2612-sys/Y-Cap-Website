import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import '@fontsource-variable/playfair-display'
import '@fontsource-variable/playfair-display/wght-italic.css'
import './theme.css'
import './dashboard.css'
import './sections.css'
import './responsive.css'
import { enhance } from './enhance.mjs'

async function connect(form, callbacks, signal) {
  if(location.protocol!=='https:'&&!['127.0.0.1','localhost'].includes(location.hostname))return
  const config = await fetch('/api/contact/config', { signal, cache:'no-store', redirect:'error' })
  if(!config.ok || !config.headers.get('content-type')?.includes('application/json'))return
  const { siteKey, enabled } = await config.json()
  if(!enabled || !siteKey || signal.aborted)return
  const script=document.createElement('script')
  script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async=true
  script.onerror=callbacks.failed
  script.onload=()=>{
    if(signal.aborted)return
    try {
      const id=window.turnstile.render(form.querySelector('#turnstile'), {
        sitekey:siteKey, action:'kennismaking', theme:'dark', size:form.clientWidth<355?'compact':'flexible',
        callback: callbacks.token,
        'expired-callback':()=>callbacks.token(''),
        'error-callback':()=>{callbacks.token('');callbacks.failed()}
      })
      callbacks.ready(id)
    } catch {callbacks.failed()}
  }
  document.head.append(script)
}
async function send(payload) {
  const response=await fetch('/api/contact',{
    method:'POST', headers:{'Content-Type':'application/json'}, redirect:'error',
    credentials:'omit', cache:'no-store', signal:AbortSignal.timeout(20000),body:JSON.stringify(payload)
  })
  return response.status===201 && response.headers.get('content-type')?.includes('application/json') && (await response.json()).received===true
}

enhance(document.querySelector('.yc-site'),{connect,send,reset:id=>window.turnstile?.reset(id)})
