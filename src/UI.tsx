import {flushSync} from 'react-dom'
import {runThemeWave} from './themeWave'
import company from './company.json'
import {useState, useRef,useEffect} from 'react'
import {Link,NavLink,useLocation} from 'react-router-dom'
import {ArrowUpRight,ArrowRight,Menu,X,Sun,Moon,ChevronDown,Mail,Phone,MapPin,MessageCircle} from 'lucide-react'
import {services,address,email,social} from './content'
export const Brand=()=><Link className="brand" to="/" aria-label="FiveM Infotech home"><img src="/brand.svg" alt=""/><span>FiveM <b>Infotech</b></span></Link>
export const Eyebrow=({children}:{children:React.ReactNode})=><div className="eyebrow"><i/>{children}</div>
export function Button({to,children,secondary=false}:{to:string,children:React.ReactNode,secondary?:boolean}){return <Link className={'btn '+(secondary?'secondary':'primary')} to={to}>{children}{secondary?<ArrowUpRight size={16}/>:<ArrowRight size={17}/>}</Link>}
function ThemeToggle() {
 const [dark, setDark] = useState(() => document.documentElement.dataset.theme !== 'light')
 const animating = useRef(false)
 async function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
   if (animating.current) return
   animating.current = true
   try {
     await runThemeWave(event.currentTarget, () => {
       const theme = dark ? 'light' : 'dark'
       document.documentElement.dataset.theme = theme
       document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#f7f9fb' : '#050810')
       flushSync(() => setDark(!dark))
       try { localStorage.setItem('fivem-theme', theme) } catch { /* Storage may be unavailable. */ }
     })
   } finally { animating.current = false }
 }
 return <button type="button" className="theme-toggle" aria-label="Dark theme" aria-pressed={dark}
   title={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>
   <span className="theme-icon" key={dark ? 'sun' : 'moon'}>{dark ? <Sun size={18} aria-hidden="true"/> : <Moon size={18} aria-hidden="true"/>}</span>
 </button>
}
export function Header(){const [mobile,setMobile]=useState(false),[mega,setMega]=useState(false),[scroll,setScroll]=useState(false);const ref=useRef<HTMLElement>(null),trigger=useRef<HTMLButtonElement>(null),burger=useRef<HTMLButtonElement>(null);const loc=useLocation()
 useEffect(()=>{setMobile(false);setMega(false)},[loc.key])
 useEffect(()=>{const onScroll=()=>setScroll(window.scrollY>15);onScroll();window.addEventListener('scroll',onScroll,{passive:true});const outside=(e:PointerEvent)=>{if(!ref.current?.contains(e.target as Node)){setMega(false);setMobile(false)}};document.addEventListener('pointerdown',outside);return()=>{window.removeEventListener('scroll',onScroll);document.removeEventListener('pointerdown',outside)}},[])
 return <header ref={ref} className={scroll?'scrolled':''} onKeyDown={e=>{if(e.key==='Escape'){if(mega){setMega(false);trigger.current?.focus()}else{setMobile(false);burger.current?.focus()}}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)){setMega(false);setMobile(false)}}}><div className="wrap navrow"><Brand/><nav aria-label="Main navigation" id="main-nav" className={mobile?'open':''}><NavLink end to="/">Home</NavLink><NavLink to="/about">About Us</NavLink><button ref={trigger} aria-expanded={mega} aria-controls="services-menu" className={loc.pathname.startsWith('/services')?'active':''} onClick={()=>setMega(!mega)}>Services <ChevronDown size={13}/></button><NavLink to="/products">Our Products</NavLink><NavLink to="/blog">Blog</NavLink><NavLink to="/contact">Contact Us</NavLink>{mega&&<div id="services-menu" className="mega"><Link className="mega-title" to="/services">Explore all services <ArrowRight size={16}/></Link>{services.map(s=><Link key={s.slug} to={'/services/'+s.slug}><s.icon size={19}/>{s.name}</Link>)}</div>}</nav><div className="nav-actions"><Link className="navcta" to="/contact">Get a Consultation <ArrowUpRight size={16}/></Link><ThemeToggle/><button className="burger" ref={burger} aria-label={mobile?'Close navigation':'Open navigation'} aria-expanded={mobile} aria-controls="main-nav" onClick={()=>{setMobile(!mobile);setMega(false)}}>{mobile?<X/>:<Menu/>}</button></div></div></header>
}
export function ContactLinks(){return <div className="contacts"><a href={'mailto:'+email}><Mail/>{email}</a><a href="tel:+918108102342"><Phone/>+91 810 810 2342</a><a href="https://wa.me/918108102342"><MessageCircle/>WhatsApp</a><span><MapPin/>{address}</span></div>}
export function Footer(){return <footer><div className="wrap footgrid"><div><Brand/><p>{company.footer}</p><form className="newsletter" method="post" action="https://formsubmit.co/5fivempvt@gmail.com"><label htmlFor="newsletter-email">Email updates</label><input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="Your email" required/><button className="btn secondary" type="submit">Sign up</button></form><div className="social">{social.map(([n,u])=><a key={n} href={u}>{n} ↗</a>)}</div></div><div><h3>Explore</h3>{[['Home','/'],['About Us','/about'],['Our Products','/products'],['Hospital Management System','/products/hospital-management-system'],['Blog','/blog'],['Contact Us','/contact']].map(([n,u])=><Link key={u} to={u}>{n}</Link>)}</div><div><h3>Services</h3>{services.map(s=><Link key={s.slug} to={'/services/'+s.slug}>{s.name}</Link>)}</div><div><h3>Get in touch</h3><ContactLinks/></div></div><div className="wrap footbase"><span>© {new Date().getFullYear()} FiveM Infotech</span><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms and Conditions</Link></div></footer>}
export function ServicesGrid(){return <div className="service-grid">{services.map(s=><Link key={s.slug} to={'/services/'+s.slug} className={'service-card '+s.short.toLowerCase().replace(' ','-')}><s.icon size={29}/><h3>{s.name}</h3><p>{s.desc}</p><span>Learn more <ArrowUpRight size={15}/></span></Link>)}</div>}
export function ProductPanel(){return <div className="product-panel"><div><Eyebrow>Healthcare software</Eyebrow><h3>Hospital Management System</h3><p>A shared patient record connects reception, clinical teams, pharmacy and billing across the hospital.</p><Button to="/products/hospital-management-system">Explore HMS</Button></div><Link className="screen" to="/products/hospital-management-system"><img src="/media/hms.png" width="1440" height="900" loading="lazy" alt="Official HMS emergency department board"/></Link></div>}
