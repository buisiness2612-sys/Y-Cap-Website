const brand = {
  name: 'YCAP Finance',
  intro: 'YCAP Finance ondersteunt ondernemers bij hun financiële administratie, boekhouding en belastingzaken. Met persoonlijke begeleiding, heldere communicatie en inzichtelijke cijfers creëren we samen een sterke financiële basis voor uw onderneming.',
  email: '', phone: '', linkedin: '', kvk: '', logo: '', portrait: '',
}

const nav = [
  ['/', 'Home'], ['/over-ons/', 'Over ons'], ['/diensten/', 'Diensten'],
  ['/voor-ondernemers/', 'Voor ondernemers'], ['/tarieven/', 'Tarieven'],
  ['/kennisbank/', 'Kennisbank'], ['/contact/', 'Contact']
]

const services = [
  {
    slug:'financiele-administratie', name:'Financiële administratie', icon:'folders',
    text:'Een vaste plek voor uw facturen, bonnen en bankmutaties.',
    detail:'Waar staat die ene inkoopfactuur? We richten de administratie in rond uw werkdag. Samen bepalen we hoe u stukken aanlevert en wie controleert of alles binnen is.',
    example:'U bestelt materialen bij verschillende leveranciers. Per betaling is terug te vinden bij welke bestelling en factuur die hoort.'
  },
  {
    slug:'boekhouding', name:'Boekhouding', icon:'book',
    text:'We verwerken uw inkomsten en uitgaven en controleren de boekingen.',
    detail:'We spreken af welke kosten u apart wilt volgen. Zo kunt u in de boekhouding bijvoorbeeld zien wat transport, inkoop en huisvesting elk kosten.',
    example:'Uw uitgaven stijgen terwijl uw omzet gelijk blijft. We vergelijken de kosten per rubriek en bespreken waar het verschil vandaan komt.'
  },
  {
    slug:'btw-aangifte', name:'Btw-aangifte', icon:'percent',
    text:'We controleren de onderliggende stukken en bereiden uw aangifte voor.',
    detail:'Per aangiftetijdvak lopen we de verkoop- en inkoopfacturen na. U ziet welke informatie nog ontbreekt en we spreken af wie de aangifte indient.',
    example:'Een leverancier stuurt een creditfactuur. We bekijken samen hoe die samenhangt met de oorspronkelijke factuur en de aangifte.'
  },
  {
    slug:'inkomstenbelasting', name:'Inkomstenbelasting', icon:'document',
    text:'Hulp bij uw aangifte en uitleg over de cijfers die daarvoor nodig zijn.',
    detail:'We brengen samen in kaart welke zakelijke en persoonlijke informatie nodig is. We bespreken vragen vooraf en nemen de uitkomst met u door.',
    example:'U bent in de loop van het jaar gestart als ondernemer. We bespreken hoe u uw jaaropgave en de cijfers uit uw onderneming aanlevert.'
  },
  {
    slug:'jaarafsluiting', name:'Jaarafsluiting', icon:'calendar',
    text:'We sluiten het boekjaar af en bespreken het resultaat met u.',
    detail:'We controleren onder meer de banksaldi, openstaande posten en boekingen rond de jaarwisseling. U krijgt uitleg bij het resultaat en de balans.',
    example:'In januari betaalt een klant een factuur uit december. We kijken hoe u de openstaande post terugziet in de cijfers van het afgesloten jaar.'
  },
  {
    slug:'financieel-advies', name:'Financieel advies', icon:'compass',
    text:'Bespreek wat een investering of uitbreiding voor uw onderneming betekent.',
    detail:'U legt een concrete keuze op tafel. Samen bekijken we de verwachte inkomsten, uitgaven en betaalmomenten en zetten we de mogelijkheden naast elkaar.',
    example:'U overweegt een nieuwe werkruimte. We brengen de eenmalige verhuiskosten en het effect van de nieuwe huur op uw maandelijkse uitgaven in beeld.'
  },
  {
    slug:'managementrapportages', name:'Managementrapportages', icon:'chart',
    text:'Volg uw omzet, kosten en resultaat met rapportages die bij uw bedrijf passen.',
    detail:'We kiezen met u welke cijfers u nodig hebt en hoe vaak u ze wilt bespreken. Daarbij kunt u perioden, projecten of onderdelen van uw bedrijf vergelijken.',
    example:'Uw agenda staat vol, maar uw resultaat blijft achter. Een vergelijking van de uren en inkoop per project kan helpen om het verschil te verklaren.'
  },
  {
    slug:'starters', name:'Ondersteuning voor startende ondernemers', icon:'sprout',
    text:'Richt uw administratie vanaf de eerste factuur overzichtelijk in.',
    detail:'Welke werkzaamheden houdt u zelf in de hand? We helpen u een routine op te bouwen voor uw facturen, betalingen en financiële vragen.',
    example:'U hebt uw eerste opdracht afgerond. We lopen samen het traject door van het opstellen van de factuur tot de verwerking van de betaling.'
  }
]

const benefits = [
  ['users','Persoonlijke benadering','Uw vragen en de manier waarop u werkt vormen het begin van ieder gesprek.'],
  ['message','Duidelijke communicatie','Bij de cijfers vertellen we wat er is veranderd en welke actie van u nodig is.'],
  ['chart','Financieel inzicht','We laten zien hoe uw omzet, resultaat en beschikbare geld zich tot elkaar verhouden.'],
  ['laptop','Digitale ondersteuning','We helpen u een vaste werkwijze te vinden voor digitale bonnen en facturen.'],
  ['target','Aandacht voor uw onderneming','We kiezen samen welke cijfers voor uw branche en bedrijfsmodel het meest zeggen.'],
  ['trend','Ondersteuning bij financiële groei','We rekenen met u mee als u wilt uitbreiden, investeren of personeel wilt aannemen.']
]

const groups = [
  {name:'Zzp’ers',icon:'user',text:'Wilt u weten wat er na een drukke maand overblijft? We bespreken uw ontvangsten, kosten en openstaande facturen.', services:['boekhouding','inkomstenbelasting','btw-aangifte']},
  {name:'Startende ondernemers',icon:'sprout',text:'Van uw eerste bon tot uw eerste aangifte. U krijgt hulp bij de inrichting en weet wat u zelf kunt bijhouden.',services:['starters','financiele-administratie','btw-aangifte']},
  {name:'MKB-bedrijven',icon:'building',text:'Breng structuur aan in de samenwerking tussen uw team en de boekhouding, van dagelijkse verwerking tot jaarafsluiting.',services:['financiele-administratie','jaarafsluiting','managementrapportages']},
  {name:'Groeiende ondernemingen',icon:'trend',text:'Nieuwe mensen, een grotere locatie of extra voorraad? We helpen u de gevolgen voor uw resultaat en cashflow te vergelijken.',services:['financieel-advies','managementrapportages','boekhouding']}
]

const processSteps = [
  ['Kennismaking','We horen graag hoe uw bedrijf werkt en wat u wilt uitbesteden. U kunt uw vragen stellen en beoordelen of onze aanpak bij u past.'],
  ['Inventarisatie','We bekijken de huidige administratie, de gebruikte software en de afspraken rond aangiften. Daarna leggen we de taken en kosten aan u voor.'],
  ['Inrichting van de administratie','We maken afspraken over de aanlevering en richten de boekhouding in. U weet waar u documenten aanlevert en hoe u cijfers terugvindt.'],
  ['Financieel inzicht en begeleiding','We nemen de cijfers met u door op de afgesproken momenten en bespreken wat veranderingen betekenen voor uw volgende beslissing.']
]
const packages = ['Essential','Professional','Business']
const articles = [
  {
    slug:'facturen-bijhouden',tag:'Administratie',icon:'folders',
    title:'Hoe houdt u zicht op openstaande facturen?',
    intro:'Met een vaste controle ziet u welke klanten nog moeten betalen en wanneer u contact kunt opnemen.',
    parts:[
      ['Houd één overzicht bij','Noteer per factuur de klant, het factuurnummer, het bedrag en de afgesproken betaaldatum. Houd het ontvangen bedrag apart bij, zodat een deelbetaling zichtbaar blijft.'],
      ['Controleer de bankmutaties','Vergelijk uw overzicht op een vast moment met de ontvangen betalingen. Let op klanten die meerdere facturen tegelijk betalen of een afwijkende omschrijving gebruiken.'],
      ['Maak een vervolgafspraak','Is een factuur volgens uw overzicht nog niet betaald? Controleer eerst of de klant de juiste factuur ontving. Leg vast wat u afspreekt en op welke datum u weer contact opneemt.']
    ],service:'financiele-administratie'
  },
  {
    slug:'winst-en-cashflow',tag:'Financieel inzicht',icon:'chart',
    title:'Waarom staat uw winst niet op de bank?',
    intro:'Een factuur kan al meetellen voor uw resultaat terwijl de betaling nog onderweg is. Een voorbeeld maakt het verschil duidelijk.',
    parts:[
      ['Een opdracht in maart','Stel dat in maart een afgeronde opdracht van € 4.000 als omzet is geboekt. De bijbehorende kosten van € 1.500 zijn die maand betaald. In dit vereenvoudigde voorbeeld laten we belastingen en andere posten buiten beschouwing.'],
      ['De betaling volgt in april','De opdracht draagt in maart € 2.500 bij aan het resultaat. Uw bankrekening laat over maart juist een daling van € 1.500 zien. Pas in april komt de € 4.000 binnen.'],
      ['Bekijk beide overzichten','Leg uw resultatenoverzicht naast de betalingen die u verwacht. Welke facturen staan nog open en welke uitgaven gaan binnenkort van de rekening? Zo ziet u waar het verschil zit.']
    ],service:'managementrapportages'
  },
  {
    slug:'eerste-kennismaking',tag:'Ondernemen',icon:'message',
    title:'Wat bespreekt u tijdens een eerste kennismaking?',
    intro:'Drie vragen helpen u duidelijk te maken welke ondersteuning u zoekt. Voor het eerste gesprek hoeft u geen financiële stukken mee te sturen.',
    parts:[
      ['Wat kost u nu tijd?','Denk aan de laatste keer dat u de administratie bijwerkte. Was het verzamelen van bonnen het meeste werk of zat u met vragen over de boekingen? Schrijf één concreet voorbeeld op.'],
      ['Wat wilt u zelf blijven doen?','Misschien stuurt u graag zelf facturen en wilt u het bijhouden van betalingen uitbesteden. Bespreek welke taken goed gaan en welke u liever overdraagt.'],
      ['Welke cijfers mist u?','Bedenk welke beslissing u binnenkort moet nemen. Wilt u een extra medewerker aannemen of een grote voorraad inkopen? Zo kunnen we bespreken welk overzicht u daarbij zou helpen.']
    ],service:'financieel-advies'
  }
]

const routes = [
  ['/', 'Administratiekantoor voor ondernemers', 'Persoonlijke begeleiding bij uw administratie, boekhouding en belastingzaken. Ontdek de diensten van YCAP Finance en plan een vrijblijvende kennismaking.'],
  ['/over-ons/', 'Over ons', 'Maak kennis met de persoonlijke aanpak van YCAP Finance en lees hoe we met ondernemers samenwerken.'],
  ['/diensten/', 'Financiële diensten', 'Bekijk onze diensten voor ondernemers, van boekhouding en belastingaangiften tot rapportages en financieel advies.'],
  ['/voor-ondernemers/', 'Voor ondernemers', 'Bekijk welke ondersteuning past bij u als zzp’er, starter, mkb-ondernemer of ondernemer met een groeiend bedrijf.'],
  ['/tarieven/', 'Tarieven en pakketten', 'Bespreek de omvang van uw administratie en vraag naar de mogelijkheden en kosten van onze dienstverlening.'],
  ['/kennisbank/', 'Kennisbank voor ondernemers', 'Lees praktische voorbeelden over uw administratie, betalingen en financiële overzichten.'],
  ['/contact/', 'Contact en kennismaking', 'Neem contact op met YCAP Finance voor een vrijblijvend gesprek over uw administratie en financiële vragen.'],
  ...services.map(item=>['/diensten/'+item.slug+'/', item.name, item.text]),
  ...articles.map(item=>['/kennisbank/'+item.slug+'/',item.title,item.intro]),
  ['/privacy/', 'Privacyverklaring', 'Informatie over het gebruik van het contactformulier bij YCAP Finance.'],
  ['/voorwaarden/', 'Algemene voorwaarden', 'Beschikbaarheid van de algemene voorwaarden van YCAP Finance.']
]

export { brand, nav, routes, services, benefits, groups, processSteps, packages, articles }
