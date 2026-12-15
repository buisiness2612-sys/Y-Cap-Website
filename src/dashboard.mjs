import { h } from './h.mjs'
import { icon } from './ui.mjs'
import { months, examples, euro, overview, coords, curve } from './figures.mjs'

function spark(values, index) {
  const max=Math.max(...values),min=Math.min(...values)
  const points=values.map((v,i)=>[i*10,27-23*(v-min)/(max-min||1)])
  const line=curve(points)
  const key='spark'+index
  return h('svg',{className:'spark',viewBox:'0 0 110 33',preserveAspectRatio:'none','aria-hidden':true},
    h('defs',null,h('linearGradient',{id:key,x1:0,x2:0,y1:0,y2:1},h('stop',{offset:'0%',stopColor:'currentColor',stopOpacity:'.38'}),h('stop',{offset:'100%',stopColor:'currentColor',stopOpacity:'0'}))),
    h('path',{d:line+' L110 33H0Z',fill:`url(#${key})`}),
    h('path',{d:line,fill:'none',stroke:'currentColor',strokeWidth:'1.6',vectorEffect:'non-scaling-stroke',pathLength:'1',className:'draw'}))
}
function metrics(data) {
  return ['Omzet','Nettowinst','Banksaldo'].map((name,i)=>{
    const {val,delta}=data.stats[i]
    return h('div',{className:'metric'},
      h('div',{className:'measure'},name),
      h('strong',{'data-euro':val},euro(val)),
      h('div',{className:'delta'},delta?[
        icon('trend',15),h('span',null,'+'+delta+'%'),h('span',{className:'hidden-copy'},' tegenover vorig jaar')
      ]:'Basisjaar'),
      spark([data.revenue,data.profit,data.balance][i],i))
  })
}
function plot(data){
  const points=coords(data.profit)
  return h('div',{className:'plot-box'},
    h('div',{className:'scale','aria-hidden':true},[32,24,16,8,0].map(n=>h('span',null,n?'€ '+n+'k':'€ 0'))),
    h('div',{className:'plot'},
      h('div',{className:'gridlines','aria-hidden':true},[0,1,2,3,4].map(()=>h('span'))),
      h('div',{className:'bars'},months.map((mo,i)=>{
        const rev=data.revenue[i],earn=data.profit[i]
        return h('button',{className:'month',type:'button',
          'aria-label':`${mo}, omzet ${euro(rev)}, nettowinst ${euro(earn)}`,'aria-pressed':false},
          h('span',{className:'revenue-bar',style:{height:(100*rev/32000)+'%',animationDelay:i*38+'ms'}}),
          h('span',{className:'profit-bar',style:{height:(100*earn/32000)+'%',animationDelay:i*38+'ms'}}),
          h('span',{className:'monthname','aria-hidden':true},mo),
          h('span',{className:'plot-tip','aria-hidden':true},h('b',null,mo),
            h('span',null,'Omzet ',h('b',null,euro(rev))),h('span',null,'Nettowinst ',h('b',null,euro(earn)))))
      })),
      h('svg',{className:'line-chart',viewBox:'0 0 480 160',preserveAspectRatio:'none',fill:'none','aria-hidden':true},
        h('path',{d:curve(points),stroke:'currentColor',strokeWidth:2.4,strokeLinejoin:'round',vectorEffect:'non-scaling-stroke',className:'draw',pathLength:1})),
      points.map(([x,y],i)=>h('i',{className:'node','aria-hidden':true,style:{left:(100*x/480)+'%',top:(100*y/160)+'%',animationDelay:(450+i*78)+'ms'}}))))
}
function dashboardFace(year){
  const data=overview(year)
  return h('div',{className:'dash-stage'},
    h('div',{className:'dash-window'},
      h('div',{className:'dash-title'},
        h('h2',null,icon('graph',23),'Financieel overzicht'),
        h('label',{className:'period'},icon('date',15),
          h('select',{'aria-label':'Voorbeeldjaar',defaultValue:String(year)},
            Object.keys(examples).reverse().map(yr=>h('option',{value:yr},yr))),icon('down',15))),
      h('div',{className:'metric-row'},metrics(data)),
      h('div',{className:'graph'},
        h('div',{className:'graph-head'},h('div',{className:'series'},h('span',null,'Omzet'),h('span',null,'Nettowinst')),
          h('div',{className:'plot-modes',role:'group','aria-label':'Grafiekweergave'},
            h('button',{type:'button','aria-label':'Staaf- en lijngrafiek','aria-pressed':true,'data-view':'line'},icon('line',17)),
            h('button',{type:'button','aria-label':'Dubbele staafgrafiek','aria-pressed':false,'data-view':'bars'},icon('bars',17)))),
        plot(data)),
      h('div',{className:'invoice'},icon('receipt',19),h('span',null,'Openstaande facturen ',h('b',null,data.bills)),
        h('strong',{'data-euro':data.pending},euro(data.pending)))),
    h('div',{className:'bubble good'},h('span',{className:'bubble-icon'},icon('check',22)),h('span',null,'Administratie op orde')),
    h('div',{className:'bubble flow'},h('span',{className:'bubble-icon'},icon('trend',24)),
      h('div',null,h('span',null,'Positieve cashflow'),h('strong',null,'+ ',h('span',{'data-euro':data.flow},euro(data.flow))))),
    h('p',{className:'demo'},icon('info',14),'Voorbeelddashboard · Fictieve cijfers'))
}
function dashboard() {
  return h('section',{className:'dashboard','aria-label':'Voorbeelddashboard met fictieve cijfers'},
    h('div',{id:'demo-face'},dashboardFace(2026)),
    [2024,2025,2026].map(yr=>h('template',{'data-year':yr},dashboardFace(yr))),
    h('span',{className:'hidden-copy','aria-live':'polite',id:'year-announce'}))
}

export { dashboard, dashboardFace }
