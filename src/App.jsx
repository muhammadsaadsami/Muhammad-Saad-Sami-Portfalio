import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import Effects from './Effects.jsx';
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Cpu, Database, Github, Linkedin, Mail, Menu, Moon, Phone, Sun, X, Braces, Sparkles, GraduationCap, Terminal, Layers3 } from 'lucide-react';

const links = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Services', 'Contact'];
const skills = [
  { name: 'C++', icon: Code2, note: 'Programming language' },
  { name: 'Python', icon: Terminal, note: 'Programming language' },
  { name: 'HTML5', icon: Braces, note: 'Web structure' },
  { name: 'CSS3', icon: Layers3, note: 'Web styling' },
  { name: 'JavaScript', icon: Cpu, note: 'Web interactivity' },
  { name: 'DSA', icon: Database, note: 'Problem solving' },
  { name: 'AI Tools', icon: Sparkles, note: 'ChatGPT, Claude, Gemini' }
];

function Orb() {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.12;
      mesh.current.rotation.y += delta * 0.18;
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.12;
    }
  });
  return <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.4}>
    <mesh ref={mesh} scale={1.48}>
      <icosahedronGeometry args={[1, 18]} />
      <MeshDistortMaterial color="#3de5df" roughness={0.16} metalness={0.72} distort={0.28} speed={1.4} />
    </mesh>
  </Float>;
}
function Scene() {
  return <div className="scene" aria-hidden="true"><Canvas camera={{ position: [0, 0, 5], fov: 46 }} dpr={[1, 1.5]}>
    <ambientLight intensity={0.7} /><pointLight position={[3, 4, 4]} intensity={28} color="#64f5ed" /><pointLight position={[-4, -2, 1]} intensity={18} color="#9274ff" />
    <Stars radius={55} depth={35} count={900} factor={2} saturation={0.2} fade speed={0.35} /><Orb />
  </Canvas></div>;
}
function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function SectionTitle({ eyebrow, title, text }) {
  return <Reveal className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</Reveal>;
}
function Navbar({ light, setLight }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    links.forEach(l => { const el = document.getElementById(l.toLowerCase()); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <header className="nav-wrap"><nav className="nav glass">
    <a className="brand" href="#home" aria-label="SAADI home"><span>SAADI<span className="brand-dot">.</span></span></a>
    <div className={`nav-links ${open ? 'show' : ''}`}>{links.map(l => <a key={l} className={active === l.toLowerCase() ? 'active' : ''} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)}</div>
    <div className="nav-actions"><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a><button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
  </nav></header>;
}
function Typing() {
  const words = ['BS Computer Science Student', 'Aspiring Software Developer', 'Interested in Web Technologies'];
  const [t, setT] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const len = words[t.i].length;
    const wait = !t.del && t.n === len ? 1400 : t.del ? 35 : 75;
    const id = setTimeout(() => {
      if (!t.del && t.n === len) setT({ ...t, del: true });
      else if (t.del && t.n === 0) setT({ i: (t.i + 1) % words.length, n: 0, del: false });
      else setT({ ...t, n: t.n + (t.del ? -1 : 1) });
    }, wait);
    return () => clearTimeout(id);
  }, [t]);
  return <span className="typing">{words[t.i].slice(0, t.n)}</span>;
}
function Hero() {
  return <section className="hero section" id="home">
    <Scene />
    <div className="hero-grid"></div>
    <div className="hero-content">
      <Reveal><div className="availability"><span className="pulse"></span> COMPUTER SCIENCE &amp; ARTIFICIAL INTELLIGENCE</div></Reveal>
      <Reveal delay={0.1}><p className="hero-kicker">HELLO, I'M</p><h1><span>SAADI</span><em>✳</em></h1></Reveal>
      <Reveal delay={0.2}><p className="hero-role"><Typing/></p><p className="hero-copy">A Computer Science undergraduate interested in practical programming, web development, and creative digital solutions. I enjoy learning through hands-on projects and collaborative work.</p></Reveal>
      <Reveal delay={0.3}><div className="hero-buttons"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="https://www.linkedin.com/in/saadi-khan-9100a8349/" target="_blank" rel="noopener noreferrer">LinkedIn profile <ArrowUpRight size={17}/></a></div><div className="hero-contact"><a href="mailto:mrsaadi910@gmail.com">✉ mrsaadi910@gmail.com</a><span>⌖ Karak, Pakistan</span></div></Reveal>
      <div className="hero-meta"><span><b>01</b> / PORTFOLIO</span><span>BASED IN PAKISTAN <span className="meta-line"></span></span></div>
    </div>
    <Reveal delay={0.25} className="portrait-wrap"><div className="portrait-orbit orbit-one"></div><div className="portrait-orbit orbit-two"></div><div className="portrait-frame"><img src="/profile.jpg" onError={e => { e.currentTarget.src = '/profile-placeholder.svg'; }} alt="Portrait of Muhammad Saad Sami" /></div><div className="floating-chip chip-top"><Code2 size={16}/> <span>CODE<br/><b>CREATE</b></span></div><div className="floating-chip chip-bottom"><Sparkles size={16}/> <span>FUTURE<br/><b>FOCUSED</b></span></div></Reveal>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
  </section>;
}
function About() {
  return <section className="section content-section" id="about"><SectionTitle eyebrow="01 — A LITTLE ABOUT ME" title={<>Curious mind.<br/><span className="gradient-text">Builder at heart.</span></>} text="A quick introduction to the person behind the code."/>
    <div className="about-layout"><Reveal className="about-copy"><p className="large-copy">I'm <strong>Muhammad Saad Sami</strong>, a Computer Science student who enjoys turning ideas into practical digital experiences.</p><p>I study at Khushal Khan Khattak University Karak, where I am building my foundation in programming, software development, and problem-solving. I enjoy exploring technology, learning new tools, and improving through hands-on projects.</p><p>My goal is to grow into a skilled software developer and create useful solutions through technology.</p><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a></Reveal>
      <Reveal delay={0.12} className="info-panel glass"><div className="panel-top"><span className="eyebrow">PROFILE / 001</span><span className="status-pill">STUDENT</span></div><div className="info-row"><span>FULL NAME</span><b>Muhammad Saad Sami</b></div><div className="info-row"><span>DEGREE</span><b>BS Computer Science</b></div><div className="info-row"><span>UNIVERSITY</span><b>Khushal Khan Khattak<br/>University Karak</b></div><div className="info-row"><span>FOCUS</span><b>Software Development</b></div><div className="info-row"><span>INTERESTS</span><b>Programming · Technology</b></div></Reveal></div>
  </section>;
}
function Education() {
  return <section className="section content-section education-section" id="education"><SectionTitle eyebrow="02 — THE JOURNEY" title={<>Learning is a<br/><span className="gradient-text">continuous process.</span></>}/>
    <Reveal className="timeline-card glass"><div className="timeline-marker"><GraduationCap size={22}/></div><div><span className="eyebrow">CURRENT EDUCATION</span><h3>Bachelor of Science in Computer Science</h3><p className="university">Khushal Khan Khattak University Karak</p><span className="status-pill">Currently studying</span></div><span className="timeline-index">EDU / 01</span></Reveal>
  </section>;
}
function Skills() {
  return <section className="section content-section" id="skills"><SectionTitle eyebrow="03 — MY TOOLKIT" title={<>The tools I use<br/><span className="gradient-text">to bring ideas to life.</span></>} text="A growing set of technical skills I continue to develop through practice."/>
    <div className="skills-grid">{skills.map((s, i) => { const Icon = s.icon; return <Reveal delay={i * 0.06} key={s.name}><div className="skill-card glass"><div className="skill-icon"><Icon size={23}/></div><div><h3>{s.name}</h3><p>{s.note}</p></div><span className="skill-number">0{i+1}</span></div></Reveal>; })}</div>
  </section>;
}
function Projects() {
  const projects = [
    { no:'01', name:'Country Management System', type:'SOFTWARE PROJECT', desc:'A software project focused on managing country-related information and organizing data efficiently through a structured management system.', tags:['Data management','Programming'], symbol:'⌘' },
    { no:'02', name:'AgriVision', type:'AGRICULTURE + TECHNOLOGY', desc:'An agriculture-focused technology project exploring how modern software and intelligent technologies can support agricultural applications.', tags:['Agriculture','Technology'], symbol:'✳' }
  ];
  return <section className="section content-section projects-section" id="projects"><SectionTitle eyebrow="04 — SELECTED WORK" title={<>Ideas made<br/><span className="gradient-text">into projects.</span></>} text="A couple of projects from my development journey."/>
    <div className="projects-grid">{projects.map((p, i) => <Reveal delay={i*.12} key={p.no}><article className={`project-card glass project-${i+1}`}><div className="project-art"><span className="project-symbol">{p.symbol}</span><span className="project-no">PROJECT / {p.no}</span><div className="art-ring ring-a"></div><div className="art-ring ring-b"></div><div className="art-cross">+</div></div><div className="project-body"><div className="eyebrow">{p.type}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div><span className="project-note">Project details available on request</span></div></article></Reveal>)}</div>
  </section>;
}
function Services() {
  const items = [{icon:Code2,n:'Programming',d:'Writing structured, efficient, and maintainable code.'},{icon:Layers3,n:'Web Development',d:'Building responsive and visually appealing web experiences.'},{icon:Cpu,n:'Problem Solving',d:'Applying logical thinking and DSA concepts to solve challenges.'}];
  return <section className="section content-section" id="services"><SectionTitle eyebrow="05 — WHAT I DO" title={<>A foundation for<br/><span className="gradient-text">what comes next.</span></>}/>
    <div className="services-grid">{items.map((x,i)=>{const Icon=x.icon;return <Reveal delay={i*.08} key={x.n}><div className="service-card"><span className="service-icon"><Icon size={23}/></span><span className="eyebrow">0{i+1} / CAPABILITY</span><h3>{x.n}</h3><p>{x.d}</p><span className="service-arrow"><ArrowUpRight size={19}/></span></div></Reveal>})}</div>
  </section>;
}
function Contact() {
  const [form, setForm] = useState({name:'',email:'',subject:'',message:''});
  const [error,setError] = useState('');
  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) { setError('Please complete every field before continuing.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Please enter a valid email address.'); return; }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:mrsaadi910@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setError('Your email app should open with your message. Send it there to complete delivery.');
  }
  return <section className="section content-section contact-section" id="contact"><SectionTitle eyebrow="06 — START A CONVERSATION" title={<>Have an idea?<br/><span className="gradient-text">Let's make it happen.</span></>} text="Whether it is a project, a question, or an opportunity — I'd be happy to hear from you."/>
    <div className="contact-layout"><Reveal className="contact-details"><a href="mailto:mrsaadi910@gmail.com" className="contact-item glass"><span className="contact-icon"><Mail/></span><span><small>EMAIL ME</small><b>mrsaadi910@gmail.com</b></span><ArrowUpRight className="contact-arrow"/></a><a href="https://wa.me/923189045656" target="_blank" rel="noopener noreferrer" className="contact-item glass"><span className="contact-icon"><Phone/></span><span><small>WHATSAPP ME</small><b>03189045656</b></span><ArrowUpRight className="contact-arrow"/></a><a href="https://www.linkedin.com/in/saadi-khan-9100a8349/" target="_blank" rel="noopener noreferrer" className="contact-item glass"><span className="contact-icon"><Linkedin/></span><span><small>CONNECT WITH ME</small><b>LinkedIn Profile</b></span><ArrowUpRight className="contact-arrow"/></a><a href="https://www.google.com/maps/search/?api=1&query=Karak%2C+Khyber+Pakhtunkhwa%2C+Pakistan" target="_blank" rel="noopener noreferrer" className="contact-item glass"><span className="contact-icon">⌖</span><span><small>LOCATION</small><b>Karak, Khyber Pakhtunkhwa, Pakistan</b></span><ArrowUpRight className="contact-arrow"/></a><div className="contact-note"><span className="pulse"></span> Open to conversations and learning opportunities.</div></Reveal>
      <Reveal delay={0.1}><form className="contact-form glass" onSubmit={submit}><div className="form-head"><span className="eyebrow">SEND A MESSAGE</span><span className="form-code">SAADI / CONTACT</span></div><div className="form-row"><label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" /></label><label>Your email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@example.com"/></label></div><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What is this about?"/></label><label>Message<textarea rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about it..."/></label>{error && <p className="form-message" role="status">{error}</p>}<button className="button primary submit-btn" type="submit">Prepare email <ArrowUpRight size={17}/></button><p className="form-hint">This form opens your email application; it does not send or store messages itself.</p></form></Reveal></div>
  </section>;
}
function Footer() {
  return <footer className="footer"><div className="footer-main"><a className="brand" href="#home"><span>SAADI<span className="brand-dot">.</span></span></a><p>Designed with curiosity.<br/>Built with code.</p><a className="back-top" href="https://www.linkedin.com/in/saadi-khan-9100a8349/" target="_blank" rel="noopener noreferrer">LINKEDIN <ArrowUpRight size={15}/></a><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© 2026 MUHAMMAD SAAD SAMI</span><span>CREATIVITY · TECHNOLOGY · INNOVATION</span><span>MADE IN PAKISTAN <span className="footer-dot">✳</span></span></div></footer>;
}
export default function App() {
  const [light,setLight] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:110,damping:25,restDelta:0.001});
  const [loading,setLoading] = useState(true);
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),850);return()=>clearTimeout(t)},[]);
  return <div className={light ? 'app light' : 'app'}>
    <motion.div className="scroll-progress" style={{scaleX}}/>
    {loading && <motion.div className="preloader" initial={{opacity:1}} animate={{opacity:0}} transition={{duration:.35,delay:.5}} onAnimationComplete={()=>setLoading(false)}><div className="pre-logo">SAADI<span>.</span></div><span>INITIALIZING PORTFOLIO...</span><div className="load-line"><i/></div></motion.div>}
    <Effects/>
    <Navbar light={light} setLight={setLight}/>
    <main><Hero/><About/><Education/><Skills/><Projects/><Services/><Contact/></main>
    <Footer/>
    <a className="floating-mail" href="mailto:mrsaadi910@gmail.com" aria-label="Email Muhammad Saad Sami"><Mail size={18}/></a>
  </div>;
}