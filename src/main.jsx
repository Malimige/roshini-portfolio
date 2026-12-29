import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDown, Menu, X, ExternalLink, ChevronLeft, ChevronRight, PenTool, Code2, Brain, Database } from 'lucide-react';
import './styles.css';

const academyScreenshots = [
  'Screenshot 2026-12-29 140203.png',
  'Screenshot 2026-12-29 140244.png',
  'Screenshot 2026-12-29 140308.png',
  'Screenshot 2026-12-29 140324.png',
  'Screenshot 2026-12-29 140337.png',
  'Screenshot 2026-12-29 140357.png',
  'Screenshot 2026-12-29 140422.png',
  'Screenshot 2026-12-29 140435.png',
  'Screenshot 2026-12-29 140454.png',
  'Screenshot 2026-12-29 140517.png',
  'Screenshot 2026-12-29 140536.png',
  'Screenshot 2026-12-29 140554.png',
  'Screenshot 2026-12-29 140609.png',
  'Screenshot 2026-12-29 140626.png',
  'Screenshot 2026-12-29 140642.png'
];

const happyDropsScreenshots = [
  'Screenshot 2026-12-29 150732.png',
  'Screenshot 2026-12-29 150844.png',
  'Screenshot 2026-12-29 150904.png',
  'Screenshot 2026-12-29 150918.png',
  'Screenshot 2026-12-29 150942.png',
  'Screenshot 2026-12-29 150956.png',
  'Screenshot 2026-12-29 151014.png'
];

const projects = [
  {
    number: '01', category: 'CLIENT PROJECT', title: 'Happy Drops',
    summary: 'A wellness and e-commerce platform designed around natural products, workshops and a personalised wellness journey.',
    role: 'Website UI/UX design in Figma; independently created the Wellness Lifestyle Assessment interface; collaborated with the team on implementation.',
    tags: ['Figma', 'UI/UX Design', 'React', 'REST APIs', 'PostgreSQL'],
    image: '/images/happy-drops-figma-overview.webp', alt: 'Happy Drops website design screens',
    imageHoverZoom: true,
    liveScreenshots: happyDropsScreenshots,
    liveLink: 'https://www.happydrops.fi/'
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
  },
  {
    number: '04', category: 'CORPORATE WEBSITE', title: 'Finnish Happiness Academy',
    summary: 'Designed and created the About Us page for the Finnish Happiness Academy website.',
    role: 'Designed and created the About Us page.',
    tags: ['WordPress', 'UI/UX Design', 'Responsive Web Design', 'Website Customisation'],
    gallery: academyScreenshots,
    liveLink: 'https://happinessacademy.fi/'
  }
];

const tickerItems = ['PRODUCT DESIGN', 'USER EXPERIENCE', 'AI & MACHINE LEARNING', 'SOFTWARE DEVELOPMENT'];

function FigmaMagnifier({ src, alt, className = 'project-visual project-visual--zoom' }) {
  const imageRef = useRef(null);
  const [lens, setLens] = useState(null);

  const updateLens = event => {
    if (event.pointerType === 'touch') return;
    const image = imageRef.current;
    if (!image || !image.naturalWidth || !image.naturalHeight) return;

    const rect = image.getBoundingClientRect();
    const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const contentWidth = image.naturalWidth * scale;
    const contentHeight = image.naturalHeight * scale;
    const contentLeft = (rect.width - contentWidth) / 2;
    const contentTop = (rect.height - contentHeight) / 2;
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;

    if (pointerX < contentLeft || pointerX > contentLeft + contentWidth ||
        pointerY < contentTop || pointerY > contentTop + contentHeight) {
      setLens(null);
      return;
    }

    const magnification = 2.5;
    const diameter = Math.min(420, rect.width, rect.height, contentWidth * magnification, contentHeight * magnification);
    const radius = diameter / 2;
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const focusX = clamp(pointerX - contentLeft, radius / magnification, contentWidth - radius / magnification);
    const focusY = clamp(pointerY - contentTop, radius / magnification, contentHeight - radius / magnification);
    const left = clamp(pointerX, radius, rect.width - radius);
    const top = clamp(pointerY, radius, rect.height - radius);

    setLens({
      left,
      top,
      diameter,
      backgroundSize: `${contentWidth * magnification}px ${contentHeight * magnification}px`,
      backgroundPosition: `${radius - focusX * magnification}px ${radius - focusY * magnification}px`
    });
  };

  return <div className={`figma-magnifier ${className}`} onPointerMove={updateLens} onPointerLeave={() => setLens(null)}>
    <img ref={imageRef} src={src} alt={alt}/>
    {lens && <span
      className="figma-magnifier-lens"
      aria-hidden="true"
      style={{
        left: `${lens.left}px`,
        top: `${lens.top}px`,
        width: `${lens.diameter}px`,
        height: `${lens.diameter}px`,
        backgroundImage: `url("${src}")`,
        backgroundSize: lens.backgroundSize,
        backgroundPosition: lens.backgroundPosition
      }}
    />}
  </div>;
}

function Project({ project }) {
  return <article className={`project-detail${project.liveScreenshots ? ' project-detail--happy-drops' : ''}`}>
    <div className="project-topline"><span>{project.number} / {project.category}</span><span>SELECTED WORK</span></div>
    <div className={`project-card${project.liveScreenshots ? ' project-card--overview-only' : ''}`}>
      {project.liveScreenshots
        ? null
        : project.gallery
          ? <ScreenshotCarousel images={project.gallery}/>
          : project.imageHoverZoom
            ? <FigmaMagnifier src={project.image} alt={project.alt}/>
            : <div className="project-visual"><img src={project.image} alt={project.alt}/></div>}
      <div className={`project-copy${project.liveScreenshots ? ' project-copy--happy-drops' : ''}`}>
        {project.liveScreenshots
          ? <>
              <div className="happy-drops-overview-heading">
                <p className="kicker">PROJECT OVERVIEW</p>
                <h3>{project.title}</h3>
              </div>
              <div className="happy-drops-overview-grid">
                <div className="happy-drops-summary"><p>{project.summary}</p></div>
                <div className="happy-drops-contribution">
                  <p className="role-label">MY CONTRIBUTION</p>
                  <p>{project.role}</p>
                </div>
              </div>
            </>
          : <>
              <p className="kicker">PROJECT OVERVIEW</p><h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="role-label">MY CONTRIBUTION</p><p>{project.role}</p>
            </>}
        {project.tags && <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
        {project.liveLink && <div className="project-live-link">
          <a className="live-website-button" href={project.liveLink} target="_blank" rel="noreferrer">
            View Live Website <ArrowUpRight size={14} aria-hidden="true"/>
          </a>
        </div>}
        {project.link && <a className="inline-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14}/></a>}
      </div>
    </div>
    {project.liveScreenshots && <div className="project-showcases">
      <section className="project-showcase figma-design-section" aria-labelledby="happy-drops-figma-title">
        <div className="project-showcase-heading">
          <div>
            <h4 id="happy-drops-figma-title">FIGMA DESIGN</h4>
            <p>Original UI/UX design created in Figma</p>
          </div>
        </div>
        <FigmaMagnifier src={project.image} alt={project.alt} className="figma-design-frame"/>
      </section>
      <section className="project-showcase live-website-section" aria-labelledby="happy-drops-live-title">
        <div className="project-showcase-heading">
          <h4 id="happy-drops-live-title">Live Website – Implemented Screens</h4>
        </div>
        <ScreenshotCarousel
          images={project.liveScreenshots}
          imageBasePath="/images"
          label="Happy Drops live website"
          imageDescription="Happy Drops implemented website"
        />
      </section>
    </div>}
  </article>
}

function ScreenshotCarousel({
  images,
  imageBasePath = '/images/finnish-happiness-academy',
  label = 'Finnish Happiness Academy',
  imageDescription = 'Finnish Happiness Academy About Us page'
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentImage = images[currentIndex];
  const imagePath = `${imageBasePath}/${encodeURIComponent(currentImage)}`;

  useEffect(() => {
    if (isPaused) return undefined;
    const intervalId = window.setInterval(() => {
      setCurrentIndex(index => (index + 1) % images.length);
    }, 4500);
    return () => window.clearInterval(intervalId);
  }, [images.length, isPaused]);

  const showSlide = index => {
    setCurrentIndex((index + images.length) % images.length);
  };
  const resumeAfterFocus = event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
  };

  return <div
    className="project-visual project-visual--gallery"
    role="region"
    aria-label={`${label} screenshot gallery`}
    aria-roledescription="carousel"
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
    onFocus={() => setIsPaused(true)}
    onBlur={resumeAfterFocus}
  >
    <div className="gallery-frame">
      <img
        key={currentImage}
        className="gallery-image"
        src={imagePath}
        alt={`${imageDescription}, screenshot ${currentIndex + 1} of ${images.length}`}
      />
    </div>
    <div className="gallery-controls">
      <button className="gallery-arrow" type="button" aria-label="Previous screenshot" onClick={() => showSlide(currentIndex - 1)}>
        <ChevronLeft size={18}/>
      </button>
      <div className="gallery-pagination" aria-label={`Screenshot ${currentIndex + 1} of ${images.length}`}>
        <span className="gallery-counter">{String(currentIndex + 1).padStart(2, '0')}</span>
        <div className="gallery-dots" aria-label="Choose a screenshot">
          {images.map((image, index) => <button
            key={image}
            className={index === currentIndex ? 'gallery-dot active' : 'gallery-dot'}
            type="button"
            aria-label={`Go to screenshot ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : undefined}
            onClick={() => showSlide(index)}
          />)}
        </div>
        <span className="gallery-total">{String(images.length).padStart(2, '0')}</span>
      </div>
      <button className="gallery-arrow" type="button" aria-label="Next screenshot" onClick={() => showSlide(currentIndex + 1)}>
        <ChevronRight size={18}/>
      </button>
    </div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactProgress, setContactProgress] = useState(0);
  const [contactRevealed, setContactRevealed] = useState(false);
  const [contactDragging, setContactDragging] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    const sections = ['work', 'about', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visibleSections = entries.filter(entry => entry.isIntersecting);
      if (!visibleSections.length) return;
      visibleSections.sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
      setActiveSection(visibleSections[0].target.id);
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const handleContactProgress = event => {
    const progress = Number(event.target.value);
    setContactProgress(progress);
    setContactRevealed(progress >= 95);
  };
  const resetContactSlider = () => {
    if (!contactRevealed) setContactProgress(0);
  };
  const finishContactDrag = () => {
    setContactDragging(false);
    resetContactSlider();
  };

  return <>
    <header className="nav wrap">
      <a className="wordmark" href="#home" onClick={closeMenu}>ROSHINI<span>FERNANDO</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        <a href="#work" className={activeSection === 'work' ? 'active' : undefined} aria-current={activeSection === 'work' ? 'location' : undefined} onClick={closeMenu}>Work</a>
        <a href="#about" className={activeSection === 'about' ? 'active' : undefined} aria-current={activeSection === 'about' ? 'location' : undefined} onClick={closeMenu}>About</a>
        <a href="#contact" className={activeSection === 'contact' ? 'active' : undefined} aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={closeMenu}>Contact</a>
      </nav>
      <a className="nav-cta" href="#contact">Let’s connect <ArrowUpRight size={15}/></a>
      <button className="menu" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>
        {menuOpen ? <X/> : <Menu/>}
      </button>
    </header>
    <main>
      <div className="intro-strip wrap">
        <div className="eyebrow"><span className="status-dot" aria-hidden="true"/> BASED IN FINLAND <span className="eyebrow-line" aria-hidden="true"/> DESIGN × TECHNOLOGY</div>
      </div>
      <section className="hero wrap" id="home"><div className="hero-copy"><p className="intro">Hello, I’m Roshini.</p><h1>Product thinking meets thoughtful technology<span className="period">.</span></h1><p className="subhead">Product Designer <i>·</i> AI &amp; Machine Learning Enthusiast <i>·</i> IT Engineering Student</p><p className="hero-text">I enjoy shaping useful digital experiences, designing intuitive interfaces and exploring how software and AI can solve real problems.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">About me <ArrowDown size={15}/></a></div><div className="hero-foot"><span>01 / 04</span><span className="foot-rule"/><span>SELECTED WORK</span></div></div><div className="portrait-wrap"><div className="portrait-halo"/><img className="portrait" src="/images/roshini-portrait.png" alt="Professional portrait of Roshini Fernando"/><div className="portrait-index">RF <span>—</span> 2027</div></div></section>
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
      <section className="about-section" id="about">
        <div className="wrap about-inner">
          <div className="about-heading">
            <p className="kicker">ABOUT ME</p>
            <h2>Creative thinking.<br/>Technical <em>curiosity</em>.</h2>
            <p className="about-role">Information Technology Engineering Student</p>
            <p className="about-location">Metropolia University of Applied Sciences · Finland</p>
          </div>
          <div className="about-copy">
            <p>I’m an Information Technology engineering student at Metropolia University of Applied Sciences, specialising in Machine Learning.</p>
            <p>I bring together product design, software development and AI. I enjoy understanding user needs, creating clear interfaces and collaborating to turn ideas into working products.</p>
            <p>I also bring seven years of experience in financial services administration, business processes and enterprise systems support.</p>
            <div className="skills">
              <div className="skill-item">
                <span className="skill-icon" aria-hidden="true"><PenTool size={17} strokeWidth={1.6}/></span>
                <div className="skill-copy"><b>DESIGN</b><span>Figma · UI/UX · User flows · Prototyping</span></div>
              </div>
              <div className="skill-item">
                <span className="skill-icon" aria-hidden="true"><Code2 size={17} strokeWidth={1.6}/></span>
                <div className="skill-copy"><b>DEVELOPMENT</b><span>Python · Java · JavaScript · React · Node.js</span></div>
              </div>
              <div className="skill-item">
                <span className="skill-icon" aria-hidden="true"><Brain size={17} strokeWidth={1.6}/></span>
                <div className="skill-copy"><b>DATA &amp; AI</b><span>Machine Learning · RAG · LoRA · Streamlit</span></div>
              </div>
              <div className="skill-item">
                <span className="skill-icon" aria-hidden="true"><Database size={17} strokeWidth={1.6}/></span>
                <div className="skill-copy"><b>TOOLS &amp; DATABASES</b><span>Git · GitHub · PostgreSQL · MariaDB · SQLite · JUnit</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="contact wrap" id="contact">
        <p className="kicker">HAVE A PROJECT OR OPPORTUNITY?</p>
        <h2>Let’s create something<br/>meaningful<span className="period">.</span></h2>
        <p>I’m interested in opportunities where design, technology and problem-solving come together.</p>
        <a className="button primary" href="mailto:roshinif22@gmail.com">Get in touch <ArrowUpRight size={17} aria-hidden="true"/></a>
        <label className={`contact-reveal${contactDragging ? ' is-dragging' : ''}`}>
          <span className="contact-reveal-label">{contactRevealed ? 'CONTACT DETAILS REVEALED' : 'SLIDE TO REVEAL CONTACT DETAILS'}</span>
          <span className={`contact-range${contactDragging ? ' is-dragging' : ''}`}>
            <span className="contact-range-end" aria-hidden="true"/>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={contactProgress}
              style={{ '--contact-progress': `${contactProgress}%` }}
              aria-label="Slide right to reveal email and social links"
              aria-valuetext={contactRevealed ? 'Contact details revealed' : `${contactProgress}%`}
              onChange={handleContactProgress}
              onPointerDown={() => setContactDragging(true)}
              onPointerUp={finishContactDrag}
              onPointerCancel={finishContactDrag}
              onBlur={finishContactDrag}
            />
          </span>
        </label>
        <div className={`contact-links${contactRevealed ? ' revealed' : ''}`} aria-hidden={!contactRevealed}>
          <a href="mailto:roshinif22@gmail.com" tabIndex={contactRevealed ? 0 : -1}>roshinif22@gmail.com</a>
          <a href="https://linkedin.com/in/roshinifernando222" target="_blank" rel="noreferrer" tabIndex={contactRevealed ? 0 : -1}>LinkedIn <ExternalLink size={13} aria-hidden="true"/></a>
          <a href="https://github.com/Malimige" target="_blank" rel="noreferrer" tabIndex={contactRevealed ? 0 : -1}>GitHub <ExternalLink size={13} aria-hidden="true"/></a>
        </div>
      </section>
    </main><footer className="footer wrap"><a className="wordmark" href="#home">ROSHINI<span>FERNANDO</span></a><span>DESIGN × TECHNOLOGY · FINLAND</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
