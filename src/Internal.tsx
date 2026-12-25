import company from './company.json'
import {AboutContent,Benefits,Blog,ClientStories,Enquiry,Policy} from './Company'
import {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {ArrowUpRight,ChevronRight,Check} from 'lucide-react'
import {services,modules,pages,capabilitiesBySlug} from './content'
import {Eyebrow,Button,ContactLinks,ServicesGrid,ProductPanel} from './UI'
import Form from './Form'
function HMS(){const [tab,setTab]=useState(0);return <><div className="product-head"><h1>Hospital Management System<span>.</span></h1><p>Bring reception, clinical departments and finance together around one patient record. HMS runs on the web, Android, iOS and Windows.</p><div className="actions"><Button to="/contact?service=HMS%20demo">Request Demo</Button><a className="btn secondary" href="https://hms.fiveminfotech.com/">Visit product site <ArrowUpRight size={16}/></a></div></div><div className="gallery"><div className="gallery-tabs">{['Emergency board','Laboratory'].map((n,i)=><button key={n} aria-pressed={tab===i} onClick={()=>setTab(i)}>{n}</button>)}</div><img src={tab?'/media/laboratory.png':'/media/hms.png'} alt={tab?'HMS critical laboratory result screen':'HMS emergency department patient board'}/></div><h2>Hospital workflows</h2><div className="feature-grid">{modules.map(m=><div key={m}><Check/>{m}</div>)}</div></>}
const pagePhotos: Record<string,string> = {
 '/about':'abou', '/services':'ser', '/contact':'test-5', '/privacy':'privacy2', '/terms':'privacy2'
}
export default function Internal(){const {pathname}=useLocation(),s=services.find(item=>pathname==='/services/'+item.slug),title=pages[pathname]?.[0]||'Page not found'
 let body
 if(s)body=<><s.icon size={45} className="accent"/><h1>{s.name}<span>.</span></h1><p className="lead">{s.details}</p><Button to={'/contact?service='+encodeURIComponent(s.name)}>Discuss your requirements</Button><div className="section"><Eyebrow>Service capabilities</Eyebrow><h2>How we can help<span>.</span></h2><div className="feature-grid">{capabilitiesBySlug[s.slug].map(item=><div key={item.title}><s.icon/><article><h3>{item.title}</h3><p>{item.copy}</p></article></div>)}</div></div><Link className="textlink" to="/services">Explore all services <ArrowUpRight size={16}/></Link></>
 else if(pathname==='/services')body=<><Eyebrow>Our services</Eyebrow><h1>Our Professional IT &amp; Digital Services to Boost Your Business Success<span>.</span></h1><p className="lead">Explore the six technology practices that support your operations, your people and your next stage of growth.</p><ServicesGrid/><ClientStories/></>
 else if(pathname==='/about')body=<><Eyebrow>About FiveM Infotech</Eyebrow><AboutContent/><Benefits/><Enquiry/></>
 else if(pathname==='/blog')body=<Blog/>
 else if(pathname==='/products')body=<><Eyebrow>Our products</Eyebrow><h1>Powerful Software.<br/>Real Business Impact<span>.</span></h1><ProductPanel/></>
 else if(pathname==='/products/hospital-management-system')body=<HMS/>
 else if(pathname==='/contact')body=<><Eyebrow>Contact us</Eyebrow><div className="two-col"><div><h1>Let’s discuss your project<span>.</span></h1><p>Share your goals with our team in Navi Mumbai.</p><ContactLinks/></div><Form/></div><iframe className="office-map" src={company.map} title="FiveM Infotech office location" loading="lazy"/><ClientStories/></>
 else if(pathname==='/privacy'||pathname==='/terms')body=<Policy/>
 else body=<><h1>Page not found<span>.</span></h1><Button to="/">Back to Home</Button></>
 return <div className="internal"><div className="wrap"><div className="crumb"><Link to="/">Home</Link><ChevronRight/>{s&&<><Link to="/services">Services</Link><ChevronRight/></>}{title}</div>{pagePhotos[pathname]&&<img className="page-photo" src={'/media/company/'+pagePhotos[pathname]+'.webp'} alt=""/>}{body}</div></div>}

