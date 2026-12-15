import { h } from './h.mjs'
import { Folders, BookOpen, BadgePercent, FileText, CalendarDays, Compass, ChartNoAxesCombined, Sprout, UsersRound, MessagesSquare, Laptop, Target, TrendingUp, UserRound, Building2, CircleCheck, Wallet, ChevronDown, Calendar, ReceiptText, Coins, Menu, X, Search, ShieldCheck, Plus, Minus, Image, Info, BookOpenCheck, Landmark, ChartColumnIncreasing, Mail, ChartColumn, Clock3, ChartSpline } from 'lucide-react'
import { nav, services, brand } from './content.mjs'

const icons = { folders: Folders, book: BookOpen, percent: BadgePercent, document: FileText, calendar: CalendarDays, compass: Compass, chart: ChartNoAxesCombined, sprout: Sprout, users: UsersRound, message: MessagesSquare, laptop: Laptop, target: Target, trend: TrendingUp, user: UserRound, building: Building2, check: CircleCheck, wallet: Wallet, down: ChevronDown, date: Calendar, receipt: ReceiptText, coins: Coins, menu: Menu, close: X, search: Search, shield: ShieldCheck, plus: Plus, minus: Minus, image: Image, info: Info, bookkeep: BookOpenCheck, bank: Landmark, graph: ChartColumnIncreasing, mail: Mail, bars: ChartColumn, clock: Clock3, line: ChartSpline }
const logoShape = 'M1 4h9l12 15v20l-7-5V21L1 4Zm12 0h8l6 8-4 5L13 4Zm19 0h10L25 25v-9l7-12ZM25 29l13-16v8L25 38v-9Z'

function icon(name, size = 22, className = '') {
  return h(icons[name], {size, className:'yi '+className, strokeWidth:1.65, 'aria-hidden':true})
}

function link(href, text, className='', attrs={}) {
  return h('a', {href, className, ...attrs}, text)
}

function cta(text='Plan een kennismaking', item='') {
  return link('/contact/'+(item?'?keuze='+encodeURIComponent(item):''), [icon('calendar',18),h('span',null,text)],'yc-button filled')
}

function brandMark() {
  return h('svg',{viewBox:'0 0 44 42',className:'emblem','aria-hidden':true},
    h('path',{d:logoShape,fill:'currentColor'}))
}

function logo(){
  return link('/',brand.logo?h('img',{src:brand.logo,alt:'YCAP Finance'}):[
    brandMark(), h('span',{className:'wordmark'},'YCAP',h('small',null,'FINANCE'))
  ],'word',{'aria-label':'YCAP Finance — Home'})
}

function label(text) {return h('div',{className:'overline'},text)}

function mainNav(path){
  const current = url => url==='/'?url===path:path.startsWith(url)
  return h('header',{className:'yc-header'},
    h('div',{className:'wrap mast'},logo(),
      h('nav',{className:'yc-nav',id:'navigatie','aria-label':'Hoofdnavigatie'},
        nav.map(([url,title])=>link(url,title,current(url)?'current':'',{'aria-current':current(url)?(url===path?'page':'location'):undefined})),
        h('div',{className:'mobile-cta'},cta())),
      h('div',{className:'top-actions'},cta(),
        h('button',{type:'button',className:'toggle','aria-label':'Menu openen','aria-controls':'navigatie','aria-expanded':'false'},
          h('span'),h('span'),h('span')))))
}

function heading(kicker, title, accent, text='', center=false) {
  return h('div',{className:'heading'+(center?' center':'')},
    label(kicker),h('h2',null,title,' ',h('em',null,accent)),text?h('p',null,text):null)
}

function sectionLead(kicker, title, accent, text=''){
  return h('div',{className:'intro-panel'},mesh('small'),
    h('div',{className:'wrap intro'},label(kicker),
      h('h1',null,title,' ',h('em',null,accent)),text?h('p',null,text):null))
}

// Guilloche-achtige lijnen uit twee reeksen kubische krommen.
function mesh(kind='hero') {
  const num = kind==='small'?28:49
  const waves = Array.from({length:num},(_,i)=>{
    const f=i/(num-1)
    return h('path',{d:`M-40 ${485+f*128} C 270 ${335+f*82} 530 ${795-f*110} 895 ${502+f*69} S 1270 ${17+f*298} 1560 ${248+f*68}`.replace(/\d+\.\d+/g,n=>Number(n).toFixed(2))})
  })
  const gold = Array.from({length:18},(_,i)=>{
    const f=i/17
    return h('path',{d:`M-40 ${517+f*51} C 330 ${400+f*25} 468 ${760-f*6} 855 ${556+f*31} S 1350 ${164+f*168} 1520 ${367-f*53}`.replace(/\d+\.\d+/g,n=>Number(n).toFixed(2))})
  })
  return h('svg',{className:'mesh '+kind,'aria-hidden':true,viewBox:'0 0 1440 650',preserveAspectRatio:'none',fill:'none'},
    h('g',{stroke:'#48b98a',strokeWidth:'.75',opacity:'.26'},waves),
    h('g',{stroke:'#e6c46c',strokeWidth:'.82',opacity:'.43'},gold))
}

function endBlock(){
  return h('section',{className:'end-panel'},mesh('small'),
    h('div',{className:'wrap end'},h('div',null,label('Kennismaken'),
      h('h2',null,'Waar kunnen we u ',h('em',null,'bij helpen?'))),
      cta('Plan een vrijblijvende kennismaking')))
}

function footer(){
  return h('footer',{className:'yc-footer'},h('div',{className:'wrap'},
    h('div',{className:'footer-grid'},
      h('div',null,logo(),h('p',null,'Financiële administratie, boekhouding en belastingzaken voor ondernemers.')),
      h('div',null,h('strong',null,'Navigatie'),nav.map(([url,title])=>link(url,title))),
      h('div',null,h('strong',null,'Dienstverlening'),services.slice(0,6).map(s=>link('/diensten/'+s.slug+'/',s.name)),link('/diensten/','Alle diensten')),
      h('div',null,h('strong',null,'Contact'),
        brand.email?link('mailto:'+brand.email,brand.email):h('span',null,'E-mailadres volgt'),
        brand.phone?link('tel:'+brand.phone.replace(/\s+/g,''),brand.phone):h('span',null,'Telefoonnummer volgt'),
        brand.linkedin?link(brand.linkedin,'LinkedIn'):h('span',null,'LinkedIn volgt'),
        h('span',null,brand.kvk?'KvK '+brand.kvk:'KvK-nummer volgt'),
        link('/contact/','Kennismaken','footer-cta'))),
    h('div',{className:'colophon'},h('span',null,`© ${new Date().getUTCFullYear()} YCAP Finance`),
      link('/privacy/','Privacyverklaring'),link('/voorwaarden/','Algemene voorwaarden'))))
}

export { icon, link, cta, label, logo, brandMark, mainNav, heading, sectionLead, mesh, endBlock, footer }
