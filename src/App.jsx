import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { Menu, X, ArrowDown, Github } from './icons'
import { me, projects, skills, journey, services } from './data/content'

const nav = ['Home','About','Skills','Projects','Experience','Contact']
const Reveal = ({children, ...p}) => <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} {...p}>{children}</motion.div>
const H = ({children}) => <h2 className="text-4xl md:text-6xl mb-10 max-w-3xl">{children}</h2>
const Ext = ({href,children,className='btn'}) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>

function Navbar() {
  const [open,setOpen] = useState(false), [active,setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), {rootMargin:'-45% 0px -50%'})
    nav.forEach(n => io.observe(document.getElementById(n.toLowerCase())))
    const esc = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { io.disconnect(); removeEventListener('keydown', esc) }
  }, [])
  const links = nav.map(n => { const id = n.toLowerCase(); return <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active===id || undefined} className={`py-2 border-b ${active===id ? 'border-teal text-teal' : 'border-transparent hover:border-cream'}`}>{n}</a> })
  return <header className="sticky top-0 z-20 bg-ink border-b border-cream/10">
    <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
      <a href="#home" className="font-display font-bold">Fahiza<span className="text-teal">.</span></a>
      <div className="hidden md:flex gap-7 text-sm">{links}</div>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>{open && <motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="md:hidden overflow-hidden"><div className="flex flex-col px-5 pb-4">{links}</div></motion.div>}</AnimatePresence>
  </header>
}

const areas = ['React interfaces','REST APIs','MongoDB data models','JWT authentication']
function Hero() {
  const [i,setI] = useState(0), still = useReducedMotion(), [photo,setPhoto] = useState(true)
  const y = useTransform(useScroll().scrollY, [0,700], [0, still ? 0 : 60])
  useEffect(() => { if (still) return; const t = setInterval(() => setI(n => (n+1)%areas.length), 2500); return () => clearInterval(t) }, [still])
  const up = d => ({initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{delay:d,duration:.6}})
  return <section id="home" className="grid-bg"><div className="wrap py-6 grid lg:grid-cols-[1.4fr_1fr] gap-x-12 gap-y-6 content-center items-center min-h-[calc(100svh-4rem)]">
    <div>
      <motion.p {...up(0)} className="text-teal mb-6">● Open to developer opportunities</motion.p>
      <motion.p {...up(.1)} className="text-lg">{me.name}</motion.p>
      <motion.h1 {...up(.2)} className="text-5xl sm:text-6xl lg:text-7xl my-3">I'm Fahiza, <span className="text-teal block">MERN Developer</span></motion.h1>
      <motion.div {...up(.3)}>
        <p className="font-medium mb-2">Full-Stack MERN Developer | React Developer</p>
        <p className="mb-4">I work with <span className="text-teal font-medium">{areas[i]}</span></p>
        <p className="max-w-xl mb-8 text-cream/80">Building digital experiences that work. I build responsive, user-focused web applications by combining thoughtful frontend design with reliable backend functionality.</p>
        <div className="flex flex-wrap gap-3"><a className="btn solid" href="#projects">Explore My Work</a><a className="btn" href="#contact">Let's Talk</a><Resume/></div>
      </motion.div>
    </div>
    <motion.div style={{y}} className="self-center justify-self-center lg:justify-self-end w-full max-w-sm aspect-[4/5] rounded-t-full overflow-hidden border-2 border-teal bg-teal/10 grid place-items-center">
      {photo ? <img src="/profile.webp" alt={me.name} onError={() => setPhoto(false)} className="w-full h-full object-cover"/> : <span className="font-display text-8xl text-teal">AF</span>}
    </motion.div>
    <a href="#about" className="flex gap-2 text-sm"><ArrowDown/> Scroll down</a>
  </div></section>
}

function Resume() {
  const [ok,setOk] = useState(false)
  useEffect(() => { fetch(me.resume,{method:'HEAD'}).then(r => setOk(r.ok && r.headers.get('content-type')?.includes('pdf'))).catch(() => {}) }, [])
  return ok ? <a className="btn" href={me.resume} download>Download Resume</a> : <button className="btn opacity-60" disabled>Resume coming soon</button>
}

function Project({p}) {
  const [img,setImg] = useState(true)
  return <Reveal className={p.featured ? 'md:col-span-2 grid md:grid-cols-[1.3fr_1fr] gap-8 border-t border-cream/25 pt-8' : 'border-t border-cream/25 pt-8'}>
    <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`} className="group block overflow-hidden bg-ink text-cream aspect-[16/10] mb-4">
      {img ? <img src={`/projects/${p.name.toLowerCase()}.png`} alt={`${p.name} screenshot`} loading="lazy" onError={() => setImg(false)} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"/>
        : <span className="grid h-full place-items-center grid-bg font-display text-4xl">{p.name}</span>}
    </a>
    <div>
      <p className="text-deep text-sm mb-2">{p.type}</p>
      <h3 className={p.featured ? 'text-4xl' : 'text-2xl'}>{p.name}</h3>
      <p className="font-medium mt-1">{p.sub}</p><p className="my-4">{p.text}</p>
      <ul className="list-disc pl-5 text-sm mb-4">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <p className="font-mono text-xs mb-5">{p.tech}</p>
      <div className="flex gap-3"><Ext href={p.live} className="btn solid">Live Demo</Ext><Ext href={p.code}>GitHub Repository</Ext></div>
    </div>
  </Reveal>
}

function Contact() {
  const send = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target))
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}` }
  return <section id="contact"><div className="wrap grid md:grid-cols-2 gap-12">
    <div><H>Have a project or opportunity in mind?</H><p className="mb-6">I'm open to developer opportunities and collaborations. Feel free to get in touch.</p>
      <ul className="space-y-3"><li><a className="underline" href={`mailto:${me.email}`}>{me.email}</a></li><li><a className="underline" href={`tel:${me.phone.replace(/ /g,'')}`}>{me.phone}</a></li><li>Kasaragod, Kerala, India</li>
      <li><Ext href={me.github} className="inline-flex gap-2 underline"><Github/> GitHub</Ext></li>{me.linkedin && <li><Ext href={me.linkedin} className="underline">LinkedIn</Ext></li>}</ul></div>
    <form onSubmit={send} className="space-y-4">
      {['name','email','subject'].map(n => <label key={n} className="block capitalize">{n}<input className="field" name={n} type={n==='email'?'email':'text'} required/></label>)}
      <label className="block">Message<textarea className="field" name="message" rows="4" required/></label>
      <button className="btn solid">Open in email app</button>
      <p className="text-sm text-cream/70">This opens a draft in your email app. Press send there to deliver it.</p>
    </form>
  </div></section>
}

export default function App() {
  return <MotionConfig reducedMotion="user"><Navbar/><main>
    <Hero/>
    <div className="overflow-hidden bg-teal text-ink py-3" aria-label="Technologies"><div className="marquee">{[0,1].map(n => <ul key={n} aria-hidden={n===1} className="flex flex-wrap font-display font-bold text-2xl">{['React','Node.js','Express','MongoDB','JavaScript','REST APIs','JWT','Git'].map(t => <li key={t} className="px-6">+ {t}</li>)}</ul>)}</div></div>
    <section id="about" className="light"><div className="wrap"><H>Engineering roots, a teacher's clarity, a developer's next chapter.</H>
      <div className="grid md:grid-cols-[2fr_1fr] gap-10"><div className="space-y-4 text-lg">
        <p>I am a Full-Stack Web Developer with a background in Information Science and Engineering and practical experience building modern web applications.</p>
        <p>After gaining initial experience in .NET development and SEO, I continued developing my technical knowledge through teaching and independent learning. I recently completed MERN Stack Full-Stack Web Development training at Zephyr Technologies, where I strengthened my skills through practical projects and application development.</p>
        <p>I enjoy transforming ideas into functional applications, solving development challenges, and continuously improving my technical abilities.</p></div>
        <ul>{['Full-stack web development','React applications','REST API development','Database design and integration','Responsive web design','Practical applications'].map(x => <li key={x} className="border-b border-cream/20 py-3">{x}</li>)}</ul></div></div></section>
    <section id="skills"><div className="wrap"><H>What I work with</H>{Object.entries(skills).map(([k,v]) => <Reveal key={k} className="grid md:grid-cols-[1fr_2fr] gap-2 border-t border-cream/15 py-6 hover:text-teal"><h3 className="text-2xl">{k}</h3><p className="font-mono text-sm">{v}</p></Reveal>)}</div></section>
    <section id="projects" className="light"><div className="wrap"><H>Applications I've built</H><div className="grid md:grid-cols-2 gap-x-8 gap-y-16">{projects.map(p => <Project key={p.name} p={p}/>)}</div></div></section>
    <section id="experience"><div className="wrap"><H>Experience and education</H>
      <ol>{journey.map(([d,t,x]) => <li key={t} className="relative grid md:grid-cols-[1fr_2fr] gap-2 pl-6 pb-10">
        <motion.span aria-hidden initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} className="absolute left-0 inset-y-0 w-px bg-teal origin-top"/>
        <p className="font-mono text-sm text-teal">{d}</p><div><h3 className="text-2xl mb-2">{t}</h3><p className="text-cream/80">{x}</p></div></li>)}</ol>
      <h2 className="text-3xl mt-12 mb-6">Achievements</h2><div className="grid md:grid-cols-2 gap-8">
        <p className="border-t border-teal pt-4"><strong className="block text-xl">First Place, Website Development Programme</strong>Halloween-themed event conducted by Zephyr Technologies.</p>
        <p className="border-t border-teal pt-4"><strong className="block text-xl">Capstone Project Presentation</strong>Presented MediQueue to faculty members and fellow students.</p></div></div></section>
    <section className="light"><div className="wrap"><H>How I can help</H>{services.map(([t,x]) => <div key={t} className="grid md:grid-cols-[1fr_2fr] border-t border-cream/25 py-5"><h3 className="text-xl">{t}</h3><p>{x}</p></div>)}</div></section>
    <Contact/>
  </main><footer className="border-t border-cream/10 p-6 text-center text-sm">© {new Date().getFullYear()} {me.name}</footer></MotionConfig>
}
