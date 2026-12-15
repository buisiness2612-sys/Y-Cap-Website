import { h } from './h.mjs'
import { services, packages } from './content.mjs'
import { icon, label, link } from './ui.mjs'
import { businessTypes } from './validation.mjs'

function field(name,title,type='text',length=100,required=false,autocomplete='off',options=[]){
  const id='input-'+name
  const attrs={name,id,required,autoComplete:autocomplete,'aria-describedby':id+'-error'}
  return h('div',{className:'form-field'+(['message','service','business'].includes(name)?' full':'')},
    h('label',{htmlFor:id},title,required?' *':''),
    type==='select'?h('div',{className:'select-wrap'},h('select',attrs,
      h('option',{value:''},'Maak een keuze'),options.map(([value,txt])=>h('option',{value},txt))),icon('down',17)):
      type==='textarea'?h('textarea',{...attrs,maxLength:length,rows:4,placeholder:'Waar kunnen we u mee helpen?'})
        :h('input',{...attrs,type,maxLength:length}),
    h('span',{id:id+'-error',className:'field-error'}))
}

function contact(){
  return h('section',{className:'wrap contact-layout'},
    h('div',{className:'contact-intro'},label('Contact'),
      h('h1',null,'Laten we ',h('em',null,'kennismaken.')),
      h('p',null,'Vertel kort over uw onderneming en waar u hulp bij zoekt. In een vrijblijvend gesprek bekijken we samen wat bij u past.'),
      h('div',{className:'privacy-note'},icon('shield',24),h('p',null,'Vul hier geen bankgegevens, burgerservicenummer of andere vertrouwelijke informatie in. ',link('/privacy/','Privacyverklaring')))),
    h('form',{id:'intro-form',method:'post',action:'/api/contact',noValidate:true},
      h('h2',null,'Vrijblijvende kennismaking'),
      h('p',{className:'form-state',role:'status'},'Verzending is nog niet beschikbaar. Vul alleen testgegevens in.'),
      h('p',{className:'form-hint'},'Velden met een * zijn verplicht.'),
      h('div',{className:'form-grid'},
        field('name','Naam','text',100,true,'name'),field('company','Bedrijfsnaam','text',150,false,'organization'),
        field('email','E-mailadres','email',254,true,'email'),field('phone','Telefoonnummer','tel',30,false,'tel'),
        field('business','Type onderneming','select',0,false,'off',businessTypes.map(t=>[t,t])),
        field('service','Gewenste dienstverlening','select',0,true,'off',[
          ['orientatie','Ik wil graag overleggen'],...services.map(s=>[s.slug,s.name]),...packages.map(p=>[p,'Pakket '+p])
        ]),
        field('message','Bericht','textarea',1800)),
      h('div',{className:'catch','aria-hidden':true},h('label',null,'Website',h('input',{type:'text',name:'website',tabIndex:-1,autoComplete:'off'}))),
      h('div',{id:'turnstile'}),h('p',{className:'form-result',role:'alert'}),
      h('button',{className:'yc-button filled',type:'submit',disabled:true},icon('calendar',19),h('span',null,'Vraag een vrijblijvende kennismaking aan'))))
}

export { contact }
