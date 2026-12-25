import company from './company.json'
import {Button, ContactLinks, Eyebrow} from './UI'
import Form from './Form'

export function AboutContent({brief = false}: {brief?: boolean}) {
  return <>{company.about.slice(0, brief ? 2 : 4).map((section, index) => {
    const Heading = index === 0 && !brief ? 'h1' : 'h2'
    return <section key={section.title} className="company-story about-split">
      <div><Heading>{section.title}</Heading>
        {section.copy.map(p => <p key={p}>{p}</p>)}
        {index === 0 && <ul className="topic-list">{company.qualities.map(q => <li key={q}>{q}</li>)}</ul>}
        {brief && index === 1 && <Button to="/about" secondary>More about FiveM Infotech</Button>}
      </div>
      <img className="company-photo" loading="lazy" src={section.image} alt=""/>
    </section>
  })}</>
}

export function ClientStories() {
  return <section className="company-section"><Eyebrow>Testimonials</Eyebrow>
    <h2>What our clients say</h2><div className="company-grid">{company.testimonials.map(t =>
      <figure className="client-story" key={t.name}><blockquote>{t.quote}</blockquote>
        <figcaption><img loading="lazy" src={t.image} alt=""/><span>{t.name}<small>{t.role}</small></span></figcaption>
      </figure>)}</div>
  </section>
}

export function Benefits() {
  return <section className="company-section"><Eyebrow>Why choose us</Eyebrow>
    <h2>How we support your business</h2><div className="benefits">{company.benefits.map(b =>
      <article key={b.title}><h3>{b.title}</h3><p>{b.copy}</p></article>)}</div>
  </section>
}

export function Enquiry() {
  return <section className="company-section two-col" id="enquiry"><div><Eyebrow>Contact us</Eyebrow>
    <h2>{company.enquiry.title}</h2><p>{company.enquiry.copy}</p>
    <ul className="topic-list">{company.enquiry.promises.map(p => <li key={p}>{p}</li>)}</ul><ContactLinks/>
  </div><Form/></section>
}

export function Blog() {
  const blog = company.blog
  return <><Eyebrow>Blog</Eyebrow><h1>{blog.title}</h1><p className="lead">{blog.intro}</p>
    <div className="blog-byline">{blog.authors.map(a => <div key={a.name}><img src={a.image} alt=""/>
      <span>{a.name}<small>{a.date}</small></span></div>)}</div>
    <section className="company-grid">{blog.posts.map(p => <article key={p.title}>
      <img className="company-photo" src={p.image} loading="lazy" alt=""/><h2>{p.title}</h2><p>{p.copy}</p>
    </article>)}</section>
    {([['Categories',blog.categories],['Tags',blog.tags]] as const).map(([title,items]) =>
      <section className="blog-topics" key={title}><h3>{title}</h3><ul className="topic-list">
        {items.map(item => <li key={item}>{item}</li>)}</ul></section>)}
    <Benefits/><Enquiry/>
  </>
}

export function Policy() {
  return <article className="company-policy" dangerouslySetInnerHTML={{__html:company.privacy}}/>
}
