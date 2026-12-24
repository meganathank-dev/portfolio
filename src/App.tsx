import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award,
  BriefcaseBusiness, Check, Code2, Download, ExternalLink, Github, Linkedin,
  Mail, MapPin, Menu, Moon, Sun, X,
} from 'lucide-react';
import { certifications, internships, projects, skillGroups, type Project } from './data/portfolio';
import type { ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Preloader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('mk-portfolio-loaded'));
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('mk-portfolio-loaded', '1');
      setVisible(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [visible]);
  return <AnimatePresence>{visible && <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45 } }}>
    <div className="preloader-mark">M<span>K</span><i /></div>
    <div className="preloader-bottom"><span>MEGANATHAN K</span><span>PORTFOLIO / 2026</span></div>
    <motion.div className="preloader-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.85, ease: 'easeInOut' }} />
  </motion.div>}</AnimatePresence>;
}

function Cursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = cursor.current;
    if (!node || window.matchMedia('(pointer: coarse)').matches) return;
    const move = (event: MouseEvent) => {
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const enter = (event: Event) => { if ((event.target as HTMLElement).closest('a,button,[data-cursor="hover"]')) node.classList.add('cursor-active'); };
    const leave = (event: Event) => { if ((event.target as HTMLElement).closest('a,button,[data-cursor="hover"]')) node.classList.remove('cursor-active'); };
    window.addEventListener('mousemove', move);
    document.addEventListener('pointerover', enter);
    document.addEventListener('pointerout', leave);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('pointerover', enter); document.removeEventListener('pointerout', leave); };
  }, []);
  return <div className="custom-cursor" ref={cursor} aria-hidden="true" />;
}

function Navigation({ theme, onTheme, onHome }: { theme: 'dark' | 'light'; onTheme: () => void; onHome: boolean }) {
  const [open, setOpen] = useState(false);
  const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact'];
  useEffect(() => { setOpen(false); }, [onHome]);
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="brand" aria-label="Meganathan K home"><span className="brand-symbol">M<span>K</span></span><span className="brand-name">MEGANATHAN K<small>DEVELOPER PORTFOLIO</small></span></Link>
      <nav className={`desktop-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
        {links.map((label, i) => <a key={label} href={onHome ? `#${label.toLowerCase()}` : `/#${label.toLowerCase()}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={onTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
        <a className="nav-resume" href="/resume.pdf" download>Resume <Download size={14} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}

function SectionIntro({ index, eyebrow, title, note }: { index: string; eyebrow: string; title: ReactNode; note?: string }) {
  return <div className="section-intro" data-reveal>
    <div className="section-kicker"><span>{index}</span><i />{eyebrow}</div>
    <div className="section-title-row"><h2>{title}</h2>{note && <p>{note}</p>}</div>
  </div>;
}

function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return <div className={`project-visual visual-${project.kind} accent-${project.accent} ${compact ? 'visual-compact' : ''}`}>
    <div className="visual-topbar"><span className="visual-dots"><i /><i /><i /></span><span>{project.category}</span><span className="visual-top-code">MK / {project.number}</span></div>
    {project.kind === 'dashboard' && <div className="dashboard-ui">
      <aside><b>do.</b><i /><i /><i /><i /><div className="dash-avatar" /></aside>
      <div className="dash-main"><div className="dash-greet"><small>MONDAY, 24 DECEMBER</small><b>Good work starts<br />with a clear view.</b></div><div className="dash-stats"><i /><i /><i /></div><div className="dash-chart"><div className="chart-lines"><i /><i /><i /><i /></div><div className="chart-bars"><b /><b /><b /><b /><b /><b /><b /><b /></div></div><div className="dash-list"><i /><i /><i /></div></div>
    </div>}
    {project.kind === 'code' && <div className="code-ui"><div className="code-side"><i /><i /><i /><i /><i /></div><div className="code-editor"><div className="code-tabs"><span>main.js</span><span>▶ Run</span></div><div className="code-lines">{['const sequence = [1, 2, 3];','function execute(items) {','  return items.map((item) => {','    return item * 2;','  });','}','','execute(sequence);'].map((line, i) => <p key={i}><small>{String(i + 1).padStart(2, '0')}</small><span className={`syntax-${i % 4}`}>{line}</span></p>)}</div></div><div className="code-output"><small>VISUAL OUTPUT</small><div className="output-node">01</div><div className="output-arrow">↓</div><div className="output-node">02</div><div className="output-arrow">↓</div><div className="output-node">03</div></div></div>}
    {project.kind === 'results' && <div className="result-ui"><div className="result-head"><span>STUDENT PORTAL</span><b>Academic results</b><small>Semester performance overview</small></div><div className="result-score"><span>CGPA</span><b>8.42</b><i>+0.32 this semester</i></div><div className="result-bars">{[78, 92, 68, 88, 82, 96].map((v, i) => <div key={i}><i style={{ height: `${v}%` }} /><small>S{i + 1}</small></div>)}</div><div className="result-foot"><span>SUBJECT</span><span>GRADE</span><span>STATUS</span></div><div className="result-row"><b>Data Structures</b><strong>A+</strong><em>Passed</em></div></div>}
    {project.kind === 'mobile' && <div className="phone-stage"><div className="phone-frame"><div className="phone-notch" /><div className="phone-screen"><small>GOOD FOOD, GOOD MOOD</small><b>Find your<br />next favourite.</b><div className="food-orb"><i /><i /><i /></div><div className="phone-cats"><i /><i /><i /></div><div className="phone-items"><i /><i /></div></div></div><div className="phone-note">FIGMA / MOBILE UI</div></div>}
    {project.kind === 'cafe' && <div className="cafe-ui"><small>ROSEWOOD / EST. 2025</small><b>Slow mornings.<br /><em>Good coffee.</em></b><span>Thoughtfully brewed, beautifully served.</span><div className="cafe-cup"><i /></div><div className="cafe-menu"><i /><i /><i /></div></div>}
    {project.kind === 'portfolio' && <div className="portfolio-ui"><div className="portfolio-ui-nav"><b>MK.</b><span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span></div><div className="portfolio-ui-copy"><small>CREATIVE DEVELOPER / 2026</small><b>Ideas into<br /><em>interfaces.</em></b><span>Selected work & digital experiments</span></div><div className="portfolio-ui-stamp">MK<br /><small>PORTFOLIO</small></div></div>}
    <div className="visual-index">{project.number}<span> / 06</span></div>
  </div>;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <motion.article className="project-card" data-reveal initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease }}>
    <Link to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View ${project.title} details`}>
      <ProjectVisual project={project} />
      <div className="project-meta"><span>{project.number} / {project.category}</span><ArrowUpRight size={19} /></div>
      <h3>{project.title}</h3><p>{project.short}</p>
      <div className="project-tags">{project.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
    </Link>
  </motion.article>;
}

function HomePage() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const email = 'meganathan.k.2027@gmail.com';
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return <main>
    <section className="hero-section" id="home">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.div className="hero-overline" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.05 }}><span className="availability-dot" /> COMPUTER SCIENCE ENGINEERING / 2027</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.12, ease }}>
            Making the web<br /><span>feel more</span> <em>human.</em>
          </motion.h1>
          <motion.p className="hero-lede" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.28 }}>I'm <strong>Meganathan K</strong> — an aspiring full stack developer interested in building thoughtful digital experiences through code and design.</motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.4 }}>
            <a className="button button-primary" href="#projects">Explore selected work <ArrowDownRight size={17} /></a>
            <a className="button button-quiet" href="/resume.pdf" download>Download résumé <Download size={16} /></a>
          </motion.div>
          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
            <a href="https://github.com/meganathank-dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/meganathan-k" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={`mailto:${email}`} aria-label="Email"><Mail size={17} /></a>
            <span>SALEM, TAMIL NADU, INDIA</span>
          </motion.div>
        </div>
        <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 1.18, ease }}>
          <div className="portrait-frame"><img src="/images/profile.webp" alt="Portrait of Meganathan K" /><div className="portrait-overlay"><span>MK</span><small>BUILDING WITH INTENT</small></div></div>
          <div className="portrait-sticker"><span>DEVELOP</span><b>↗</b><span>DESIGN</span></div>
          <div className="portrait-caption"><span>01 — THE PERSON</span><span>SCROLL TO EXPLORE ↓</span></div>
        </motion.div>
      </div>
      <div className="hero-bottomline"><span>SELECTED WORK / 2024—2026</span><span>FRONTEND · FULL STACK · UI/UX</span><span>SCROLL TO DISCOVER <ArrowDown size={13} /></span></div>
    </section>

    <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>DEVELOPMENT <i>✳</i> INTERACTION DESIGN <i>✳</i> CREATIVE TECHNOLOGY <i>✳</i> FULL STACK <i>✳</i> USER EXPERIENCE <i>✳</i></span>)}</div></div>

    <section className="about-section section-pad" id="about">
      <SectionIntro index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity is my<br /><em>starting point.</em></>} note="A developer in progress, always learning by building." />
      <div className="about-layout">
        <div className="about-lead" data-reveal><p className="dropcap">I’m a Computer Science and Engineering student at <strong>The Kavery Engineering College</strong>, with an interest in full stack web development, UI/UX design and software development.</p><p>I enjoy turning ideas into useful, responsive digital experiences. My focus is on strengthening frontend development, understanding backend workflows and improving the way people interact with software.</p><a href="#contact" className="text-link">Let’s connect <ArrowUpRight size={16} /></a></div>
        <div className="about-facts" data-reveal>
          <div className="fact-card"><span>01 / EDUCATION</span><b>B.E. Computer Science & Engineering</b><small>The Kavery Engineering College · 2023—2027</small></div>
          <div className="fact-card"><span>02 / ACADEMICS</span><b>7.70 <i>/ 10 CGPA</i></b><small>Current academic record</small></div>
          <div className="fact-card"><span>03 / BASED IN</span><b>Salem, India</b><small><MapPin size={13} /> Tamil Nadu</small></div>
          <div className="fact-card fact-accent"><span>04 / CAREER DIRECTION</span><b>Full Stack Development</b><small>With an eye for thoughtful UI/UX</small></div>
        </div>
      </div>
    </section>

    <section className="skills-section section-pad" id="skills">
      <SectionIntro index="02" eyebrow="TOOLS OF THE TRADE" title={<>The toolkit<br /><em>I’m growing with.</em></>} note="Technologies and practices reflected in my projects and learning." />
      <div className="skills-grid">{skillGroups.map((group, i) => <motion.div className="skill-panel" key={group.title} data-reveal initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: i * 0.08 }}><div className="skill-panel-top"><span>0{i + 1}</span><Code2 size={18} /></div><h3>{group.title}</h3><div className="skill-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}</div>
    </section>

    <section className="projects-section section-pad" id="projects">
      <SectionIntro index="03" eyebrow="SELECTED WORK" title={<>Things I’ve<br /><em>put into motion.</em></>} note="A selection of development and design projects. Open a project to explore its details." />
      <div className="projects-grid">{projects.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}</div>
      <div className="projects-endnote"><span>MORE IDEAS IN PROGRESS</span><span>06 PROJECTS / DEVELOPMENT + DESIGN</span></div>
    </section>

    <section className="experience-section section-pad" id="experience">
      <SectionIntro index="04" eyebrow="LEARNING BY DOING" title={<>Experience that<br /><em>moves me forward.</em></>} note="Internships and practical learning experiences." />
      <div className="timeline">{internships.map((item, i) => <motion.article className="timeline-item" key={`${item.company}-${item.role}`} data-reveal initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.045 }}><div className="timeline-index">0{i + 1}</div><div className="timeline-main"><div className="timeline-heading"><div><h3>{item.role}</h3><p>{item.company}</p></div><time>{item.date}</time></div><p className="timeline-detail">{item.detail}</p><div className="timeline-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></motion.article>)}</div>
    </section>

    <section className="education-section section-pad" id="education">
      <SectionIntro index="05" eyebrow="THE FOUNDATION" title={<>Built on a<br /><em>learning mindset.</em></>} note="Academic background and ongoing learning." />
      <div className="education-card" data-reveal><div className="education-icon"><Award size={25} /></div><div className="education-content"><span>2023 — 2027 / EXPECTED</span><h3>Bachelor of Engineering</h3><h4>Computer Science and Engineering</h4><p>The Kavery Engineering College</p></div><div className="education-score"><small>CGPA</small><b>7.70</b><span> / 10</span></div></div>
      <div className="education-card education-secondary" data-reveal><div className="education-icon"><BriefcaseBusiness size={23} /></div><div className="education-content"><span>2023 / STATE BOARD</span><h3>Higher Secondary Certificate</h3><h4>Ganga Kaveri Matric Higher Secondary School</h4></div><div className="education-score"><small>MARKS</small><b>62.5</b><span> %</span></div></div>
    </section>

    <section className="cert-section section-pad" id="certifications">
      <SectionIntro index="06" eyebrow="CONTINUOUS LEARNING" title={<>Learning doesn’t<br /><em>stop at a syllabus.</em></>} note="Courses, simulations and certifications collected along the way." />
      <div className="cert-grid">{certifications.map((cert, i) => <motion.article className="cert-card" key={cert.name} data-reveal initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: (i % 4) * 0.06 }}><div className="cert-top"><span>0{i + 1}</span><Award size={18} /></div><small>{cert.type}</small><h3>{cert.name}</h3><p>{cert.issuer}</p>{cert.date && <time>{cert.date}</time>}</motion.article>)}</div>
    </section>

    <section className="contact-section section-pad" id="contact">
      <div className="contact-orbit" aria-hidden="true"><i /><i /><i /></div>
      <SectionIntro index="07" eyebrow="HAVE SOMETHING IN MIND?" title={<>Let’s make<br /><em>something matter.</em></>} note="Open to meaningful conversations, collaborations and opportunities." />
      <div className="contact-bottom"><div><span className="contact-label">START A CONVERSATION</span><button className="email-copy" onClick={copyEmail}>{email} {copied ? <Check size={20} /> : <ArrowUpRight size={20} />}</button><small>{copied ? 'Email copied to clipboard' : 'Click to copy email address'}</small></div><div className="contact-links"><a href="https://www.linkedin.com/in/meganathan-k" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a><a href="https://github.com/meganathank-dev" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a><a href="https://wa.me/919342952924" target="_blank" rel="noreferrer"><Mail size={17} /> WhatsApp <ArrowUpRight size={14} /></a></div></div>
    </section>
    <footer className="site-footer"><Link to="/" className="footer-mark">MK<span>.</span></Link><span>DESIGNED & BUILT WITH INTENTION</span><span>© {new Date().getFullYear()} MEGANATHAN K</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button></footer>
  </main>;
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  const navigate = useNavigate();
  if (!project) return <main className="not-found"><span>404 / NOT FOUND</span><h1>This project<br /><em>isn’t here.</em></h1><Link to="/" className="button button-primary">Back to portfolio <ArrowRight size={16} /></Link></main>;
  const index = projects.findIndex(item => item.slug === slug);
  const next = projects[(index + 1) % projects.length];
  return <main className="project-detail-page">
    <section className="detail-hero"><div className="detail-breadcrumb"><Link to="/">HOME</Link><span>/</span><span>PROJECT {project.number}</span></div><div className="detail-heading"><div><span className="section-kicker"><span>{project.number}</span><i />{project.category}</span><h1>{project.title}<em>.</em></h1><p>{project.short}</p></div><span className="detail-side-note">SELECTED WORK<br />2024 — 2026</span></div><ProjectVisual project={project} /></section>
    <section className="detail-content section-pad"><div className="detail-description"><span className="contact-label">OVERVIEW</span><h2>Designed to make<br /><em>an idea useful.</em></h2><p>{project.description}</p><div className="detail-actions">{project.live && <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Live website <ExternalLink size={16} /></a>}{project.design && <a className="button button-primary" href={project.design} target="_blank" rel="noreferrer">View Figma prototype <ExternalLink size={16} /></a>}{project.github && <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code</a>}</div></div><div className="detail-specs"><div><span>TECH STACK</span><div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></div><div><span>PROJECT NOTES</span><ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="next-project"><div><span>NEXT PROJECT / {next.number}</span><h2>{next.title}</h2></div><button onClick={() => navigate(`/projects/${next.slug}`)} aria-label={`Open ${next.title}`}><ArrowUpRight size={26} /></button></section>
    <div className="detail-back"><Link to="/#projects"><ArrowLeft size={15} /> Back to all projects</Link></div>
  </main>;
}

function PortfolioShell() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const location = useLocation();
  const isHome = location.pathname === '/';
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on('scroll', () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [reducedMotion]);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
    });
    return () => ctx.revert();
  }, [location.pathname]);
  useEffect(() => {
    if (location.hash) {
      const timer = window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }), 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, reducedMotion]);
  return <div className={`app-shell theme-${theme}`}>
    <Preloader /><Cursor />
    <Navigation theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} onHome={isHome} />
    <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }} transition={{ duration: reducedMotion ? 0 : 0.35 }}><Routes><Route path="/" element={<HomePage />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="*" element={<ProjectDetail />} /></Routes></motion.div></AnimatePresence>
  </div>;
}

export default function App() { return <PortfolioShell />; }
