"use client";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight,
  Mail, Menu, MessageCircle, MoveUpRight, Code2, Sparkles, X, Download,
  MapPin, BriefcaseBusiness, GraduationCap, ExternalLink, Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import { education, experience, profile, projects, skills } from "@/data/portfolio";

const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{number} / {eyebrow}</span><h2>{title}</h2></div>
      <span className="heading-line" />
    </div>
  );
}

export default function PortfolioSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Skills", "Projects", "Experience", "Contact"];
  const emailReady = !profile.email.startsWith("YOUR_");
  const whatsappReady = !profile.whatsapp.includes("X");
  const githubReady = !profile.github.includes("YOUR_");
  const linkedinReady = !profile.linkedin.includes("YOUR_");
  const resumeReady = Boolean(profile.resumePath);

  return (
    <main>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Go to homepage"><span className="brand-mark">J<span>.</span></span><span>JESUTOSIN<span className="brand-muted">.DEV</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <nav className="mobile-nav">{nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}<ArrowUpRight size={15}/></a>)}</nav>}

      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
          <div className="availability"><span className="pulse-dot" /> {profile.availability}</div>
          <p className="hero-kicker">HELLO, I&apos;M {profile.firstName.toUpperCase()}.</p>
          <h1>I build <span>digital</span><br/>experiences<span className="blue-period">.</span></h1>
          <p className="hero-description">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button-quiet" href="#contact">Get in touch <ArrowDownRight size={17}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/>{profile.location}</span><span className="meta-divider"/><span><Code2 size={14}/>Software development</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
          <div className="photo-frame"><Image src="/profile-placeholder.svg" alt="Replace this placeholder with your professional portrait" fill priority className="profile-photo" sizes="(max-width: 768px) 80vw, 420px" /></div>
          <div className="floating-card floating-code"><span className="card-dot"/><span>const mindset = <b>&quot;build&quot;</b>;</span></div>
          <div className="floating-card floating-stack"><Terminal size={15}/><span>Building with purpose</span></div>
          <div className="visual-caption">CREATIVE THINKING <span>×</span> CLEAN CODE</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Curious by nature.\nDeveloper by choice." />
        <div className="about-grid">
          <div className="about-statement"><span className="quote-mark">“</span><p>I enjoy turning ideas into <span>useful, thoughtful</span> digital products.</p></div>
          <div className="about-detail"><p>I&apos;m a Computer Science graduate from {education.institution}, interested in software development, artificial intelligence, and user-centred design. I like understanding how things work, solving problems, and improving through hands-on projects.</p><p>My approach is simple: keep learning, write clear code, and build things that make a difference.</p>
            <div className="education-chip"><GraduationCap size={18}/><div><b>{education.qualification}</b><span>{education.institution} · {education.status}</span></div></div>
            <a className="text-link" href="#contact">More about working together <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills"><div className="section-wrap">
        <SectionHeading number="02" eyebrow="WHAT I WORK WITH" title="Tools in my toolkit." />
        <p className="section-intro">A growing set of technologies and skills I use to explore ideas and build solutions.</p>
        <div className="skills-grid">{skills.map((skill, i) => <motion.div key={skill.name} className="skill-card" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.035 }}><span className="skill-index">{String(i + 1).padStart(2, "0")}</span><span className="skill-name">{skill.name}</span><span className="skill-group">{skill.group}</span><ArrowUpRight className="skill-arrow" size={15}/></motion.div>)}</div>
      </div></section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading number="03" eyebrow="SELECTED WORK" title="Things I&apos;ve worked on." />
        <div className="projects-topline"><p className="section-intro">A selection of projects, experiments, and practical problem-solving.</p><span>FEATURED PROJECTS · 2026</span></div>
        <div className="project-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
          <div className={`project-art art-${project.visual}`}>
            {project.visual === "xray" ? <div className="xray-art"><div className="xray-cross">+</div><div className="lung-shape lung-left"/><div className="lung-shape lung-right"/><div className="scan-label">CHEST / XRAY_SCAN</div><div className="scan-corner">AI ANALYSIS</div></div> : project.visual === "web" ? <div className="browser-art"><div className="browser-bar"><i/><i/><i/><span>portfolio.dev</span></div><div className="browser-content"><div className="browser-small"/><div className="browser-big"/><div className="browser-lines"><i/><i/><i/></div><div className="browser-button"/></div></div> : <div className="code-art"><span>01</span><span>function build() &#123;</span><b> &nbsp; solve(problem);</b><span>&#125;</span><Sparkles size={34}/></div>}
          </div>
          <div className="project-info"><div className="project-overline"><span>{project.number} / {project.category}</span><span className="project-result">{project.result}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github !== "#" && <a href={project.github} target="_blank" rel="noreferrer">GitHub <FaGithub size={14}/></a>}{project.demo !== "#" && <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14}/></a>}{project.github === "#" && project.demo === "#" && <span className="project-link-placeholder">Project links coming soon</span>}</div></div>
        </motion.article>)}</div>
      </section>

      <section className="experience-section section-pad" id="experience"><div className="section-wrap">
        <SectionHeading number="04" eyebrow="THE JOURNEY SO FAR" title="Experience & learning." />
        <div className="experience-layout"><div className="experience-note"><BriefcaseBusiness size={23}/><p>Every experience is a chance to learn, contribute, and get better at solving problems.</p></div><div className="timeline">{experience.map((item, i) => <div className="timeline-item" key={item.role}><div className="timeline-marker">0{i + 1}</div><div className="timeline-content"><div className="timeline-top"><span>{item.period}</span><span>{item.organization}</span></div><h3>{item.role}</h3><p>{item.description}</p></div></div>)}</div></div>
      </div></section>

      <section className="contact section-wrap section-pad" id="contact">
        <div className="contact-panel"><div className="contact-glow"/><span className="eyebrow">05 / HAVE A PROJECT IN MIND?</span><h2>Let&apos;s make<br/><span>something</span> happen.</h2><p>I&apos;m open to opportunities, collaborations, and conversations about interesting ideas. Reach out and let&apos;s talk.</p><div className="contact-actions">{emailReady ? <a className="button-primary" href={`mailto:${profile.email}`}>Send me an email <Mail size={16}/></a> : <span className="button-primary button-disabled"><Mail size={16}/> Add your email in portfolio.ts</span>}{whatsappReady && <a className="button-outline" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>}{resumeReady && <a className="button-outline" href={profile.resumePath} download><Download size={16}/> Download CV</a>}</div>
          <div className="social-links">{githubReady && <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub size={17}/> GitHub <MoveUpRight size={13}/></a>}{linkedinReady && <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin size={17}/> LinkedIn <MoveUpRight size={13}/></a>}{emailReady && <a href={`mailto:${profile.email}`}><Mail size={17}/> Email <MoveUpRight size={13}/></a>}</div>
        </div>
      </section>

      <footer className="site-footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">J<span>.</span></span><span>JESUTOSIN<span className="brand-muted">.DEV</span></span></a><span>Designed & built with intention.</span><a href="#home">BACK TO TOP <ArrowUpRight size={13}/></a><span className="copyright">© {new Date().getFullYear()} {profile.name}</span></footer>
    </main>
    
  );
}
