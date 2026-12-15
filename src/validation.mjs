import { services, packages } from './content.mjs'

const businessTypes=['Zzp’er','Startende onderneming','MKB-bedrijf','Groeiende onderneming','Anders']
const validServices=['orientatie', ...services.map(item=>item.slug),...packages]
const limits={name:100,company:150,email:254,phone:30,business:70,service:90,message:1800}
function validate(raw){
  const errors={}
  const values={}
  for(const [key,limit] of Object.entries(limits)){
    const value=raw?.[key]
    values[key]=typeof value==='string'?value.trim():''
    if(value!=null && (typeof value!=='string'||value.length>limit||/[\0-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)||(key!=='message'&&/[\r\n]/.test(value))))
      errors[key]='Controleer de lengte en tekens van dit veld.'
  }
  if(!values.name) errors.name='Vul uw naam in.'
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email='Vul een geldig e-mailadres in.'
  if(values.phone && (!/^\+?[\d ()-]+$/.test(values.phone)||!/^.{7,15}$/.test(values.phone.replace(/\D/g,'')))) errors.phone='Vul een geldig telefoonnummer in.'
  if(values.business && !businessTypes.includes(values.business)) errors.business='Selecteer uw type onderneming.'
  if(!validServices.includes(values.service)) errors.service='Kies een dienst of kies voor overleg.'
  return {values,errors,ok:!Object.keys(errors).length && !raw?.website}
}

export { validate, businessTypes }
