import { euro } from './figures.mjs'
import { validate } from './validation.mjs'

function enhance(root, options={}) {
  const $ = sel=>root.querySelector(sel)
  const all = sel=>Array.from(root.querySelectorAll(sel))
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const head=$('.yc-header'), menu=$('.toggle'), timeline=$('.timeline'), heroMesh=$('.yc-hero .mesh')
  const lifecycle=new AbortController()
  const listen=(el,event,fn,props={})=>el?.addEventListener(event,fn,{...props,signal:lifecycle.signal})
  let frame=0,observer
  const scrollParent=options.scrollParent||window
  function sync(){
    frame=0
    const y=options.scrollParent?scrollParent.scrollTop:window.scrollY
    head.classList.toggle('scrolled',y>10)
    if(heroMesh) heroMesh.style.setProperty('--shift',motion.matches?'0px':Math.min(32,y*.048)+'px')
    if(timeline){
      const rect=timeline.getBoundingClientRect()
      const top=options.scrollParent?scrollParent.getBoundingClientRect().top:0
      const h=options.scrollParent?scrollParent.clientHeight:window.innerHeight
      const ratio=(h*.88+top-rect.top)/Math.max(1,rect.height*.5+h*.35)
      timeline.style.setProperty('--pct',String(Math.min(1,Math.max(0,ratio))))
    }
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(sync)}
  listen(scrollParent,'scroll',schedule,{passive:true})
  listen(window,'resize',schedule)
  listen(motion,'change',schedule)
  sync()

  function menuOpen(isOpen){
    head.classList.toggle('open',isOpen)
    menu.setAttribute('aria-expanded',String(isOpen))
    menu.setAttribute('aria-label',isOpen?'Menu sluiten':'Menu openen')
    if(isOpen) $('.yc-nav>a')?.focus({preventScroll:true})
  }
  listen(menu,'click',()=>menuOpen(!head.classList.contains('open')))
  listen(document,'click',e=>{ if(head.classList.contains('open')&&(!head.contains(e.target)||e.target.closest('a')))menuOpen(false) })
  listen(head,'focusout',event=>{if(event.relatedTarget&&!head.contains(event.relatedTarget))menuOpen(false)})
  listen(document,'keydown',e=>{
    if(e.key==='Escape'){
      if(head.classList.contains('open')){menuOpen(false);menu.focus()}
      unpin()
    }
  })
  listen(window.matchMedia('(min-width:1151px)'),'change',()=>menuOpen(false))
  if('IntersectionObserver' in window&&!motion.matches){
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('animate')
        observer.unobserve(entry.target)
      }
    },{root:options.scrollParent||null,threshold:.09})
    all('.reveal').forEach(el=>observer.observe(el))
  }

  const face=$('#demo-face')
  function count(){
    if(!face||motion.matches)return
    const items=Array.from(face.querySelectorAll('[data-euro]'))
    const start=performance.now()
    const tick=now=>{
      if(!root.isConnected||!items[0]?.isConnected||lifecycle.signal.aborted)return
      const t=motion.matches?1:Math.min(1,Math.max(0,(now-start)/1150))
      for(const el of items)el.textContent=euro(Number(el.dataset.euro)*(1-(1-t)**3))
      if(t<1)requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  function unpin(){all('.month[aria-pressed=true]').forEach(el=>el.setAttribute('aria-pressed','false'))}
  function view(mode){
    face.classList.toggle('double',mode==='bars')
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view===mode)))
  }
  count()
  listen(face,'change',event=>{
    const year=event.target.value
    const template=all('template[data-year]').find(t=>t.dataset.year===year)
    if(!template)return
    const mode=face.classList.contains('double')?'bars':'line'
    face.replaceChildren(template.content.cloneNode(true))
    $('.period select').value=year
    $('.period select').focus({preventScroll:true})
    $('#year-announce').textContent='Voorbeeldcijfers voor '+year
    view(mode)
    options.refreshIcons?.()
    count()
  })
  listen(root,'click',e=>{
    const button=e.target.closest('button')
    const pinned=button?.classList.contains('month')&&button.getAttribute('aria-pressed')==='true'
    unpin()
    if(!button)return
    if(button.dataset.view)view(button.dataset.view)
    if(button.classList.contains('month'))button.setAttribute('aria-pressed',String(!pinned))
    if(button.closest('.step')){
      const detail=$('#'+button.getAttribute('aria-controls'))
      detail.hidden=!detail.hidden
      button.setAttribute('aria-expanded',String(!detail.hidden))
      schedule()
    }
  })
  listen(face,'pointerover',e=>{
    const btn=e.target.closest('.month')
    if(e.pointerType==='mouse'&&btn?.getAttribute('aria-pressed')==='false')unpin()
  })
  listen(face,'focusin',e=>{if(e.target.closest('.month')?.getAttribute('aria-pressed')==='false')unpin()})
  listen(face,'keydown',e=>{
    if(!e.target.matches('.month')||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const list=all('.month')
    list[(list.indexOf(e.target)+(e.key==='ArrowLeft'?11:1))%12].focus()
  })

  listen($('#search'),'input',e=>{
    const words=e.target.value.toLocaleLowerCase('nl').trim().split(/\s+/)
    let n=0
    for(const card of all('.article-card')){
      card.hidden=!words.every(word=>card.textContent.toLocaleLowerCase('nl').includes(word))
      if(!card.hidden)n++
    }
    $('#results').textContent=!n?'Geen artikelen gevonden. Probeer een ander zoekwoord.':!words[0]?'':n+(n===1?' artikel':' artikelen')
  })
  const form=$('#intro-form')
  if(form) bindContact(form,options,listen,lifecycle.signal)
  return ()=>{observer?.disconnect();cancelAnimationFrame(frame);lifecycle.abort()}
}

function bindContact(form,options,listen,signal){
  const field=name=>form.elements.namedItem(name)
  const result=form.querySelector('.form-result'),state=form.querySelector('.form-state')
  const submit=form.querySelector('button[type="submit"]')
  const buttonTitle=submit.lastElementChild
  const title=buttonTitle.textContent
  const choice=options.choice??new URLSearchParams(location.search).get('keuze')
  if(choice&&Array.from(field('service').options).some(o=>o.value===choice))field('service').value=choice
  let widget, enabled=false, busy=false, verified=''
  submit.disabled=false
  function failed(){
    enabled=false
    state.hidden=false
    state.textContent='Verzending is niet beschikbaar. Vul alleen testgegevens in.'
  }
  function errorFor(input,message){
    input.setAttribute('aria-invalid',String(!!message))
    form.querySelector('#'+input.id+'-error').textContent=message||''
  }
  listen(form,'input',e=>{
    if(e.target.getAttribute('aria-invalid')==='true')errorFor(e.target,'')
    result.classList.remove('done')
    result.textContent=''
  })
  if(options.connect)options.connect(form,{
    ready(id){widget=id;enabled=true;state.hidden=true},
    token(value){verified=value},failed
  },signal).catch(failed)
  listen(form,'submit',async e=>{
    e.preventDefault()
    if(busy)return
    result.classList.remove('done')
    const data=Object.fromEntries(new FormData(form))
    const {ok,errors,values}=validate(data)
    for(const key of Object.keys(values))errorFor(field(key),errors[key])
    if(!ok){
      result.textContent='Controleer de gemarkeerde velden. Er is niets verzonden.'
      form.querySelector('[aria-invalid=true]')?.focus()
      return
    }
    if(!enabled){
      result.textContent='Het formulier is nog niet aangesloten. Er zijn geen gegevens verzonden.'
      return
    }
    if(!verified){
      result.textContent='Rond eerst de spamcontrole af.'
      return
    }
    submit.disabled=true
    busy=true
    form.setAttribute('aria-busy','true')
    buttonTitle.textContent='Aanvraag versturen…'
    result.textContent=''
    try{
      const received=await options.send({...values,website:data.website,token:verified})
      if(!received)throw new Error('Aflevering niet bevestigd')
      form.reset()
      result.classList.add('done')
      result.textContent='Bedankt. Uw aanvraag voor een vrijblijvende kennismaking is ontvangen.'
    }catch{
      result.textContent='De ontvangst is niet bevestigd. Uw invoer is bewaard op dit scherm. Probeer het later opnieuw.'
    }finally{
      busy=false
      verified=''
      submit.disabled=false
      form.removeAttribute('aria-busy')
      buttonTitle.textContent=title
      options.reset?.(widget)
    }
  })
}

export { enhance }
