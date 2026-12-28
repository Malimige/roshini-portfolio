import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDown, Menu, X, ExternalLink } from 'lucide-react';
import './styles.css';

const projects = [
  {
    number: '01', category: 'CLIENT PROJECT', title: 'Happy Drops',
    summary: 'A wellness and e-commerce platform designed around natural products, workshops and a personalised wellness journey.',
    role: 'Website UI/UX design in Figma; independently created the Wellness Lifestyle Assessment interface; collaborated with the team on implementation.',
    tags: ['Figma', 'UI/UX Design', 'React', 'REST APIs', 'PostgreSQL'],
    image: '/images/happy-drops-figma-overview.webp', alt: 'Happy Drops website design screens',
    extraImage: '/images/happy-drops-assessment.webp', extraAlt: 'Wellness Lifestyle Assessment interface',
    link: 'https://www.happydrops.fi/', linkLabel: 'View live website'
  },
  {
    number: '02', category: 'AI APPLICATION · TEAM PROJECT', title: 'IT Help Desk Assistant',
    summary: 'A conversational assistant interface designed to help users find guidance for everyday IT questions.',
    role: 'Contributed to the Streamlit user interface and unit testing as part of a team project.',
    tags: ['Python', 'Streamlit', 'Groq', 'Tavily', 'MCP', 'SQLite'],
    image: '/images/it-help-desk-assistant.webp', alt: 'IT Help Desk Assistant application interface'
  },
  {
    number: '03', category: 'SOFTWARE DEVELOPMENT · TEAM PROJECT', title: 'ClassIQ',
    summary: 'A teacher-focused gradebook and report card application built as a database-backed desktop system.',
    role: 'Contributed to JavaFX frontend interface design and implementation in a five-member Agile team.',
    tags: ['Java', 'JavaFX', 'MariaDB', 'JUnit'],
    image: '/images/classiq-login.webp', alt: 'ClassIQ application login screen'
  }
];

const tickerItems = ['PRODUCT DESIGN', 'USER EXPERIENCE', 'AI & MACHINE LEARNING', 'SOFTWARE DEVELOPMENT'];

function Project({ project }) {
  return <article className="project-detail">
    <div className="project-topline"><span>{project.number} / {project.category}</span><span>SELECTED WORK</span></div>
    <div className="project-card">
      <div className="project-visual"><img src={project.image} alt={project.alt}/></div>
      <div className="project-copy">
        <p className="kicker">PROJECT OVERVIEW</p><h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p className="role-label">MY CONTRIBUTION</p><p>{project.role}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.link && <a className="inline-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14}/></a>}
      </div>
    </div>
    {project.extraImage && <div className="assessment-feature"><img src={project.extraImage} alt={project.extraAlt}/><div><p className="kicker">FEATURED DESIGN</p><h4>Wellness Lifestyle Assessment</h4><p>Created the assessment experience with step-based navigation, category selection, response controls and progress feedback.</p></div></div>}
  </article>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactProgress, setContactProgress] = useState(0);
  const [contactRevealed, setContactRevealed] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const handleContactProgress = event => {
    const progress = Number(event.target.value);
    setContactProgress(progress);
    setContactRevealed(progress >= 95);
  };
  const resetContactSlider = () => {
    if (!contactRevealed) setContactProgress(0);
  };

  return <>
    <header className="nav wrap">
      <a className="wordmark" href="#home" onClick={closeMenu}>ROSHINI<span>FERNANDO</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="nav-cta" href="#contact">Let’s connect <ArrowUpRight size={15}/></a>
      <button className="menu" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>
        {menuOpen ? <X/> : <Menu/>}
      </button>
    </header>
    <main>
      <section className="hero wrap" id="home"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> BASED IN FINLAND <span className="eyebrow-line"/> DESIGN × TECHNOLOGY</div><p className="intro">Hello, I’m Roshini.</p><h1>Product thinking meets thoughtful technology<span className="period">.</span></h1><p className="subhead">Product Designer <i>·</i> AI &amp; Machine Learning Enthusiast <i>·</i> IT Engineering Student</p><p className="hero-text">I enjoy shaping useful digital experiences, designing intuitive interfaces and exploring how software and AI can solve real problems.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">About me <ArrowDown size={15}/></a></div><div className="hero-foot"><span>01 / 03</span><span className="foot-rule"/><span>SELECTED WORK</span></div></div><div className="portrait-wrap"><div className="portrait-halo"/><img className="portrait" src="/images/roshini-portrait.png" alt="Professional portrait of Roshini Fernando"/><div className="portrait-index">RF <span>—</span> 2027</div></div></section>
      <section className="ticker" aria-label="Areas of interest">
        <div className="ticker-track">
          {[false, true].map(isDuplicate => <div className="ticker-group" aria-hidden={isDuplicate || undefined} key={String(isDuplicate)}>
            {tickerItems.map((item, index) => <React.Fragment key={item}>
              <span>{item}</span>
              {index < tickerItems.length - 1 && <b aria-hidden="true">✳</b>}
            </React.Fragment>)}
          </div>)}
        </div>
      </section>
      <section className="work-section wrap" id="work"><div className="section-heading"><div><p className="kicker">A SELECTION OF MY WORK</p><h2>Selected projects<span className="period">.</span></h2></div><p className="section-aside">Design, engineering and<br/>AI experimentation.</p></div>{projects.map(p => <Project key={p.number} project={p}/>)}</section>
      <section className="about-section" id="about"><div className="wrap about-inner"><div><p className="kicker">A LITTLE ABOUT ME</p><h2>Creative thinking.<br/>Technical curiosity.</h2><p className="about-location">Metropolia University of Applied Sciences · Finland</p></div><div className="about-copy"><p>I’m an Information Technology engineering student at Metropolia University of Applied Sciences, specialising in Machine Learning.</p><p>I bring together product design, software development and AI. I enjoy understanding user needs, creating clear interfaces and collaborating to turn ideas into working products.</p><p>I also bring seven years of experience in financial services administration, business processes and enterprise systems support.</p><div className="skills"><div><b>DESIGN</b><span>Figma · UI/UX · User flows · Prototyping</span></div><div><b>DEVELOPMENT</b><span>Python · Java · JavaScript · React · Node.js</span></div><div><b>DATA &amp; AI</b><span>Machine Learning · RAG · LoRA · Streamlit</span></div><div><b>TOOLS &amp; DATABASES</b><span>Git · GitHub · PostgreSQL · MariaDB · SQLite · JUnit</span></div></div></div></div></section>
      <section className="contact wrap" id="contact"><p className="kicker">HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let’s create something<br/>meaningful<span className="period">.</span></h2><p>I’m interested in opportunities where design, technology and problem-solving come together.</p><a className="button primary" href="mailto:roshinif22@gmail.com">Get in touch <ArrowUpRight size={17}/></a>
        <label className="contact-reveal">
          <span>{contactRevealed ? 'CONTACT DETAILS REVEALED' : 'SLIDE TO REVEAL CONTACT DETAILS'}</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={contactProgress}
            aria-label="Slide right to reveal email and social links"
            aria-valuetext={contactRevealed ? 'Contact details revealed' : `${contactProgress}%`}
            onChange={handleContactProgress}
            onPointerUp={resetContactSlider}
            onPointerCancel={resetContactSlider}
            onKeyUp={resetContactSlider}
            onBlur={resetContactSlider}
          />
        </label>
        <div className={`contact-links${contactRevealed ? ' revealed' : ''}`} aria-hidden={!contactRevealed}>
          <a href="mailto:roshinif22@gmail.com" tabIndex={contactRevealed ? 0 : -1}>roshinif22@gmail.com</a>
          <a href="https://linkedin.com/in/roshinifernando222" target="_blank" rel="noreferrer" tabIndex={contactRevealed ? 0 : -1}>LinkedIn <ExternalLink size={13}/></a>
          <a href="https://github.com/Malimige" target="_blank" rel="noreferrer" tabIndex={contactRevealed ? 0 : -1}>GitHub <ExternalLink size={13}/></a>
        </div>
      </section>
    </main><footer className="footer wrap"><a className="wordmark" href="#home">ROSHINI<span>FERNANDO</span></a><span>DESIGN × TECHNOLOGY · FINLAND</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
