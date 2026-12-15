// Uitsluitend fictieve reeksen. Alle bedragen zijn euro's.
const months = ['Jan','Feb','Mrt','Apr','Mei','Jun','Jul','Aug','Sep','Okt','Nov','Dec']
const examples = {
  2026:{
    revenue:[10300,13900,12000,17400,15750,21400,17200,20100,25500,22300,27800,30750],
    profit:[4900,7400,6300,10100,8600,12000,10000,12900,15100,13500,17800,21200],
    balance:[40100,42000,39800,41200,43000,41800,44500,43400,46800,45000,46100,48650],
    bills:6, pending:12450, flow:9240
  },
  2025:{
    revenue:[10300,12700,9800,14500,12900,18100,15900,17650,20450,18800,24300,26100],
    profit:[4400,6400,5500,7000,7900,9900,8100,9200,12500,11500,15300,16200],
    balance:[30400,32200,30000,33100,32000,35100,33400,37200,36000,38100,37300,39410],
    bills:4, pending:8740, flow:9590
  },
  2024:{
    revenue:[7500,9300,8700,11500,9000,13500,14700,13000,16700,14500,20800,21100],
    profit:[3800,4800,4300,6900,5900,7200,8600,6900,10200,9300,12800,13500],
    balance:[24420,25500,25200,26900,25500,27900,28200,27500,29100,28300,29410,29820],
    bills:5, pending:7290, flow:5400
  }
}
const euro = n=>'€ '+Math.round(n).toLocaleString('nl-NL')
const total = a=>a.reduce((s,n)=>s+n,0)

function overview(year){
  const data = examples[year]
  const last = examples[Number(year)-1]
  function stat(s){
    const value = o => s==='balance'?o[s].at(-1):total(o[s])
    const val=value(data)
    const delta=last?((val/value(last)-1)*100).toLocaleString('nl-NL',{minimumFractionDigits:1,maximumFractionDigits:1}):null
    return {val,delta}
  }
  return {...data,stats:['revenue','profit','balance'].map(stat)}
}

// Normalised coordinates let the plot fit its container without scaling labels.
function coords(values, ceiling=32000){
  return values.map((v,i)=>[i*40+20,160-v*160/ceiling])
}
function curve(points){
  return points.map(([x,y],i)=>{
    if(!i) return `M${x} ${y}`
    const [prevX,prevY]=points[i-1]
    const mid=(prevX+x)/2
    return `C${mid} ${prevY},${mid} ${y},${x} ${y}`
  }).join(' ')
}

export { months, examples, euro, overview, coords, curve }
