import {lazy,Suspense,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Navigate,Routes,Route,useLocation} from 'react-router-dom'
import {Header,Footer} from './UI'
import {pages} from './content'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './style.css'
const Home=lazy(()=>import('./Home')),Internal=lazy(()=>import('./Internal'))
const legacyRoutes: Record<string,string> = {
 '/index':'/', '/index.html':'/', '/about.html':'/about', '/service':'/services',
 '/service.html':'/services', '/blog.html':'/blog', '/contact.html':'/contact', '/privacy.html':'/privacy'
}
function App(){const loc=useLocation();useEffect(()=>{const [title,desc]=pages[loc.pathname]||['Page not found','Return to FiveM Infotech.'];document.title=title+' | FiveM Infotech';document.querySelector('meta[name="description"]')?.setAttribute('content',desc);document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',desc)
 if(!loc.hash)window.scrollTo({top:0,behavior:'instant'});else document.getElementById(loc.hash.slice(1))?.scrollIntoView()
 },[loc.key,loc.pathname,loc.hash])
 return <><a className="skip" href="#main">Skip to content</a><Header/><main id="main" key={loc.pathname}><Suspense fallback={<div className="loading" role="status">Loading…</div>}><Routes>{Object.entries(legacyRoutes).map(([path,to])=><Route key={path} path={path} element={<Navigate replace to={to+loc.search+loc.hash}/>}/>)}<Route path="/" element={<Home/>}/><Route path="*" element={<Internal/>}/></Routes></Suspense></main><Footer/></>}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>)
