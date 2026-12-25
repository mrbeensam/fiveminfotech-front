import company from './company.json'
import {Database, Cloud, CodeXml, Megaphone, Headset, ChartNoAxesColumnIncreasing} from 'lucide-react'
export const services=[
{slug:'database-solutions',name:'Database Solutions',short:'Database',icon:Database,desc:"FiveM Infotech offers reliable and efficient database services tailored for seamless data management and scalability.",details:'A well-designed database makes daily operations more predictable. We help teams structure their data, monitor database health and resolve the queries that slow applications down.',items:['Administration and maintenance','Architecture and design','Performance tuning','Database security','Backups and recovery']},
{slug:'cloud-computing',name:'Cloud Computing',short:'Cloud',icon:Cloud,desc:"FiveM Infotech delivers reliable cloud services, ensuring secure, scalable, and cost-effective solutions for your business.",details:'Bring applications and data into a cloud environment designed around your workloads. We work across migration, infrastructure design and production operations.',items:['Cloud migration','Cloud architecture','Production support','Infrastructure management','Data engineering','DevOps and delivery pipelines']},
{slug:'software-development',name:'Software Development',short:'Development',icon:CodeXml,desc:"FiveM Infotech offers top-notch development services, crafting innovative, scalable, and customized solutions to meet your business needs",details:'Turn business requirements into software your team can use across devices. Our development work covers responsive web experiences and mobile applications tailored to your workflows.',items:['Web applications','Website development','Android applications','iOS applications','Custom business software']},
{slug:'digital-marketing',name:'Digital Marketing',short:'Marketing',icon:Megaphone,desc:'Reach the right audience and understand how your campaigns perform.',details:'Connect your content, search visibility and paid campaigns with measurable business goals. Analytics and reporting help you see which channels bring people to your business.',items:['Search engine optimization','Social media marketing','Pay-per-click advertising','Content marketing','Email marketing','Web analytics and reporting']},
{slug:'it-support',name:'Customer & IT Support',short:'IT Support',icon:Headset,desc:"FiveM Infotech delivers exceptional customer support services, ensuring prompt, reliable, and effective solutions for all your needs",details:'Give your team a point of contact for operational issues. We help diagnose technical problems and maintain the systems, networks and hardware your business uses every day.',items:['Technical troubleshooting','Specialist assistance','System maintenance','IT infrastructure support','Network management','Hardware support']},
{slug:'data-analytics',name:'Data Analytics',short:'Analytics',icon:ChartNoAxesColumnIncreasing,desc:"FiveM Infotech provides expert data analytics and visualization services, turning complex data into actionable insights and clear visuals",details:'Bring data collection, analysis and reporting into one workflow. We help teams understand their performance through visual reports that make patterns easier to interpret.',items:['Business intelligence','Data visualization','Managed analytics','Data analysis','Business reporting']}
]
export const modules=['Reception and patient registration','Outpatient consultations','Wards and ICU','Emergency department','Laboratory','Pharmacy','Billing and payments','Role-based administration']
export const stages=['Discovery and consultation','Requirement analysis','Strategy and planning','Design and development','Testing and quality assurance','Deployment','Ongoing support']
export const faqs=[
['What services does FiveM Infotech provide?','Our six practices cover databases, cloud infrastructure, software development, digital marketing, IT support and data analytics.'],
['Can you develop software for our workflows?','Yes. We develop custom web and mobile applications around business requirements. Share your users, existing systems and workflow with our team.'],
['Can you help us migrate to the cloud?','Our cloud services include architecture, migration and production support. A consultation helps identify dependencies and a suitable migration scope.'],
['What technical support is available?','Our team supports troubleshooting, maintenance, networks, hardware and IT infrastructure. Contact us to discuss your environment.'],
['How do we arrange a consultation?','Use the enquiry form, call our office or contact us on WhatsApp to discuss your project.'],
['How long does development take?','Timing depends on scope, integrations, design and testing. We can discuss a delivery plan once the requirements are understood.'],
['How can we request a quotation?','Send your project requirements, preferred schedule and optional budget. These details help the team prepare a project-specific quotation.']]
export const address='Haware Infotech Park, Sector 30A, Vashi, Navi Mumbai, Maharashtra 400703, India'
export const email='contact@fiveminfotech.com'
export const social=[['Instagram','https://www.instagram.com/fiveminfotech/'],['Facebook','https://www.facebook.com/profile.php?id=61569504815464'],['LinkedIn','https://www.linkedin.com/company/105862421/'],['YouTube','https://www.youtube.com/@fivem_infotech']]
export const pages:Record<string,[string,string]>={'/':['IT Consulting & Digital Solutions','Explore software, cloud infrastructure and reliable digital solutions designed around your business.'],'/about':['About Us','Meet FiveM Infotech, an IT consulting and digital solutions company in Navi Mumbai.'],'/services':['Our Services','Explore six technology practices for your business.'],'/products':['Our Products','Explore software products from FiveM Infotech.'],'/products/hospital-management-system':['Hospital Management System','Explore connected hospital workflows for reception, OPD, wards, laboratory, pharmacy and billing.'],'/contact':['Contact Us','Contact FiveM Infotech in Vashi, Navi Mumbai to discuss your project.'],'/privacy':['Privacy Policy','Read the official FiveM Infotech privacy policy.'],'/terms':['Terms and Conditions','Review the availability of FiveM Infotech website terms.']}
services.forEach(s=>pages['/services/'+s.slug]=[s.name,s.desc])

export const capabilitiesBySlug: Record<string, {title:string,copy:string}[]> = {
  'database-solutions': company.capabilities["DataBase"],
  'digital-marketing': company.capabilities["Digital Marketing Services"],
  'cloud-computing': company.capabilities["Cloud"],
  'software-development': company.capabilities["Development"],
  'it-support': company.capabilities["Customer Support"],
  'data-analytics': company.capabilities["Data Analystics and Visualization"],
}
pages['/blog'] = ['Blog', company.blog.intro]
pages['/terms'] = pages['/privacy']
