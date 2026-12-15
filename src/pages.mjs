import { h } from './h.mjs'
import { brand, services, benefits, groups, processSteps, packages, articles } from './content.mjs'
import { brandMark, icon, link, cta, label, mainNav, heading, sectionLead, mesh, endBlock, footer } from './ui.mjs'
import { dashboard } from './dashboard.mjs'
import { contact } from './contact.mjs'

function hero(){
  return h('section',{className:'yc-hero'},mesh(),
    h('div',{className:'wrap hero-inner'},
      h('div',{className:'hero-copy'},
        label('Your partner in financial growth'),
        h('h1',null,h('span',null,'Grip op uw cijfers.'),h('em',null,'Ruimte om te groeien.')),
        h('p',null,brand.intro),
        h('div',{className:'actions'},cta('Plan een vrijblijvende kennismaking'),link('/diensten/','Ontdek onze diensten','yc-button outlined'))),
      dashboard()))
}

function serviceCards(list=services) {
  return h('div',{className:'service-grid'},list.map(s=>h('article',{className:'service-panel reveal'},
    icon(s.icon,31),h('h3',null,s.name),h('p',null,s.text),
    link('/diensten/'+s.slug+'/','Meer informatie','text-link cover',{'aria-label':'Meer informatie over '+s.name}))))
}

function why(){
  return h('section',{className:'why block'},
    h('div',{className:'wrap why-inner'},h('div',{className:'why-title'},
      heading('Over YCAP Finance','Waarom','YCAP Finance?','Hoeveel ruimte hebt u om te investeren? En waarom blijft er deze maand minder over? Onze begeleiding begint bij de vragen die u over uw onderneming hebt.'),
      link('/over-ons/','Meer over ons','yc-button outlined')),
      h('div',{className:'value-list'},benefits.map(([i,title,desc])=>h('article',{className:'value reveal'},
        h('div',null,icon(i,24)),h('div',null,h('h3',null,title),h('p',null,desc)))))))
}

function audiences(detailed=false){
  return h('div',{className:'audiences'+(detailed?' detailed':'')},groups.map(group=>
    h('article',{className:'group-panel reveal'},icon(group.icon,29),h('h3',null,group.name),h('p',null,group.text),
      detailed?h('div',{className:'related'},group.services.map(key=>{
        const item=services.find(s=>s.slug===key)
        return link('/diensten/'+key+'/',item.name,'text-link')
      })):link('/diensten/'+group.services[0]+'/','Bekijk de dienst','cover text-link',{'aria-label':'Bekijk de dienst voor '+group.name}))))
}

function timeline(){
  return h('section',{className:'block timeline-area'},h('div',{className:'wrap'},
    heading('Stap voor stap','Onze','werkwijze','',true),
    h('div',{className:'timeline'},h('div',{className:'timeline-rail'},h('div',{className:'progress-line'})),
      processSteps.map(([title,text],i)=>h('div',{className:'step'},
        h('button',{type:'button','aria-expanded':i===0,'aria-controls':'step-'+i},
          h('span',{className:'step-dot'},i+1),h('span',null,title),icon('plus',18)),
        h('p',{id:'step-'+i,hidden:i!==0},text))))))
}

function about(){
  return [sectionLead('Over ons','Het verhaal van','YCAP Finance.'),
    h('section',{className:'wrap block about'},
      brand.portrait?h('img',{src:brand.portrait,alt:'Portret van YCAP Finance',loading:'lazy'}):
        h('div',{className:'portrait'},mesh('small'),brandMark(),h('span',null,'Portret volgt')),
      h('div',{className:'about-copy'},
        h('h2',null,'Persoonlijke aandacht voor ',h('em',null,'uw cijfers.')),
        h('p',null,'YCAP Finance ondersteunt ondernemers bij hun financiële administratie, boekhouding en belastingzaken. Het persoonlijke verhaal achter ons kantoor volgt binnenkort.'),
        h('h3',null,'Onze missie'),h('p',null,'We willen dat u begrijpt wat de cijfers betekenen voor uw dagelijkse werk en uw plannen. Daarom nemen we de tijd om uw vragen te bespreken.'),
        h('h3',null,'Onze visie'),h('p',null,'Een overzichtelijke digitale administratie en persoonlijk contact horen bij elkaar. De cijfers vormen de basis voor het gesprek over uw volgende stap.'),
        h('h3',null,'Expertise en werkervaring'),h('p',null,'Meer informatie over onze achtergrond en werkervaring volgt.'),
        link('/diensten/','Bekijk onze expertise','yc-button outlined'))),timeline()]
}

function tariffs(){
  return [sectionLead('Tarieven','Een pakket dat','bij u past.','De prijs en inhoud van de drie pakketten worden nog vastgesteld. Bespreek tijdens een kennismaking welke werkzaamheden u wilt uitbesteden.'),
    h('section',{className:'wrap block tariffs'},packages.map((name,i)=>h('article',{className:'price reveal'},
      h('div',{className:'price-mark'},Array.from({length:i+1},()=>h('i'))),
      h('h2',null,name),h('p',null,'Prijs en pakketinhoud volgen.'),
      cta('Bespreek '+name,name)))),
    h('section',{className:'wrap narrow plain block'},
      h('h2',null,'Uw kennismaking ',h('em',null,'voorbereiden')),
      h('p',null,'Hoeveel facturen verstuurt en ontvangt u ongeveer per maand? Welke administratie doet u nu zelf? En hoe vaak zou u samen de cijfers willen bespreken? Met die informatie kunnen we gerichter naar uw situatie kijken.'),
      link('/kennisbank/eerste-kennismaking/','Lees de voorbereidingstips','text-link'))]
}

function knowledge(){
  return [sectionLead('Kennisbank','Praktische vragen','over uw cijfers.','Bekijk de voorbeelden of zoek op een onderwerp.'),
    h('section',{className:'wrap block'},
      h('label',{className:'lookup'},icon('search',21),h('input',{id:'search',type:'search',placeholder:'Zoek in de kennisbank','aria-label':'Zoek in de kennisbank'})),
      h('p',{id:'results',role:'status'}),
      h('div',{className:'articles'},articles.map(item=>h('article',{className:'article-card reveal'},
        label(item.tag),h('h2',null,link('/kennisbank/'+item.slug+'/',item.title,'cover')),h('p',null,item.intro),
        h('span',{className:'text-link'},'Lees het artikel')))))]
}

function detail(path) {
  const item=services.find(s=>path==='/diensten/'+s.slug+'/')
  if(item) return [sectionLead('Dienstverlening', '', item.name,item.text),
    h('article',{className:'wrap narrow block plain'},
      link('/diensten/','Alle diensten','text-link'),h('h2',null,'Wat we voor u ',h('em',null,'kunnen doen')),
      h('p',null,item.detail),h('h3',null,'Een voorbeeld uit de praktijk'),h('p',null,item.example),
      cta('Bespreek deze dienst',item.slug))]
  const art=articles.find(a=>path==='/kennisbank/'+a.slug+'/')
  if(art) return [sectionLead(art.tag,art.title,'',art.intro),
    h('article',{className:'wrap narrow block plain'},link('/kennisbank/','Alle artikelen','text-link'),
      art.parts.map(([title,text])=>h('section',null,h('h2',null,title),h('p',null,text))),
      link('/diensten/'+art.service+'/',services.find(s=>s.slug===art.service).name,'yc-button outlined'))]
  if(path==='/privacy/') return [sectionLead('Informatie','Privacyverklaring',''),
    h('div',{className:'wrap narrow block plain'},h('p',null,'De volledige privacyverklaring van YCAP Finance volgt. Gebruik het kennismakingsformulier alleen voor algemene vragen en contactgegevens. Deel hier geen financiële documenten of andere vertrouwelijke informatie.'),
      h('p',null,'Zolang verzending niet beschikbaar is, worden de ingevulde gegevens alleen in uw browser gecontroleerd. De website slaat deze invoer niet op.'))]
  return [sectionLead('Informatie','Algemene voorwaarden',''),
    h('div',{className:'wrap narrow block plain'},h('p',null,'De algemene voorwaarden van YCAP Finance zijn nog niet gepubliceerd.'))]
}

function body(path){
  switch(path){
    case '/': return [hero(),
      h('section',{className:'wrap block service-start',id:'diensten'},
        heading('Waar we bij helpen','Onze','diensten','',true),serviceCards()),
      why(),h('section',{className:'wrap block'},heading('Voor ondernemers','Voor wie','wij werken','',true),audiences()),timeline()]
    case '/over-ons/':return about()
    case '/diensten/':return [sectionLead('Dienstverlening','Onze','diensten.','Van dagelijkse boekingen tot de afsluiting van het jaar. Kies een dienst om te zien wat die voor uw onderneming betekent.'),h('section',{className:'wrap block'},serviceCards())]
    case '/voor-ondernemers/':return [sectionLead('Voor ondernemers','Uw bedrijf,','uw vragen.','Kies de situatie die u herkent en bekijk welke diensten daarop aansluiten.'),h('section',{className:'wrap block'},audiences(true)),timeline()]
    case '/tarieven/':return tariffs()
    case '/kennisbank/':return knowledge()
    case '/contact/':return contact()
    default:return detail(path)
  }
}

function Page({path}) {
  return h('div',{className:'yc-site'},
    link('#inhoud','Direct naar de inhoud','skip'),
    mainNav(path),h('main',{id:'inhoud',tabIndex:-1},body(path),!['/contact/','/tarieven/','/privacy/','/voorwaarden/'].includes(path)&&(path==='/diensten/'||!path.startsWith('/diensten/'))?endBlock():null),
    footer())
}

export { Page }
