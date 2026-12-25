import {useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {services,email} from './content'
import {ArrowUpRight,Mail} from 'lucide-react'
export default function Form(){const [search]=useSearchParams();const [draft,setDraft]=useState(''),[errors,setErrors]=useState<Record<string,string>>({})
 const fields=[['firstName','First name','text','given-name'],['lastName','Last name','text','family-name'],['company','Company name','text','organization'],['email','Email address','email','email'],['phone','Mobile number','tel','tel']]
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const form=e.currentTarget,data=new FormData(form);const err:Record<string,string>={}
 for(const node of Array.from(form.elements)){if(!(node instanceof HTMLInputElement||node instanceof HTMLSelectElement||node instanceof HTMLTextAreaElement))continue
 if(node.required&&(!node.value.trim()||node.validity.valueMissing))err[node.name]='Please '+(node.type==='checkbox'?'confirm contact consent.':'complete this field.')
 else if(node.validity.typeMismatch)err[node.name]='Enter a valid email address.'
 else if(node.name==='phone'&&(!/^[+\d() .-]+$/.test(node.value)||!/^\d{7,15}$/.test(node.value.replace(/\D/g,''))))err.phone='Enter a phone number with 7 to 15 digits.'}
 setErrors(err);if(Object.keys(err).length){(form.elements.namedItem(Object.keys(err)[0]) as HTMLElement)?.focus();return}
 const body=[...fields.map(([key,label])=>label+': '+data.get(key)),'Service: '+data.get('service'),'Estimated budget: '+(data.get('budget')||'Unspecified'),'','Project requirements:',data.get('requirements'),'','I agree to be contacted about this enquiry.'].join('\n')
 setDraft('mailto:'+email+'?subject='+encodeURIComponent(String(data.get('service'))+' enquiry')+'&body='+encodeURIComponent(body))}
 function props(k:string){return {name:k,required:true,'aria-invalid':!!errors[k],'aria-describedby':errors[k]?k+'-err':undefined}}
 function error(k:string){return errors[k]&&<small id={k+'-err'}>{errors[k]}</small>}
 return <form noValidate onSubmit={submit} onChange={()=>setDraft('')} className="form">{fields.map(([k,l,t,a])=><label key={k}>{l}<input {...props(k)} type={t} autoComplete={a}/>{error(k)}</label>)}<label>Required service<select {...props('service')} defaultValue={search.get('service')||''}><option value="">Select a service</option>{[...services.map(s=>s.name),'HMS demo','General consultation'].map(n=><option key={n}>{n}</option>)}</select>{error('service')}</label><label>Estimated budget (optional)<input name="budget" placeholder="Amount and currency"/></label><label className="full">Project requirements<textarea {...props('requirements')} rows={4}/>{error('requirements')}</label><label className="consent full"><input type="checkbox" {...props('consent')}/>I agree to be contacted about this enquiry.{error('consent')}</label><div className="full"><button className="btn primary">Prepare email enquiry <ArrowUpRight size={16}/></button><p className="fine">Review and send your enquiry in your email app.</p>{draft&&<div role="status"><a className="btn secondary" href={draft}><Mail size={15}/>Open email draft</a></div>}</div></form>}
