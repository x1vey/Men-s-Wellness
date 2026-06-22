import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from 'framer-motion';
import { X, ArrowRight, ShoppingBag, User, Menu } from 'lucide-react';
import data from './data/assets.json';
import './index.css';

/* =====================================================
   UTILITY: Staggered word/line reveal animation
   ===================================================== */
const RevealText = ({ children, className, delay = 0, as: Tag = 'span' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  return (
    <Tag ref={ref} className={`reveal-clip ${className || ''}`}>
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '105%' }}
        animate={isInView ? { y: '0%' } : { y: '105%' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </motion.span>
    </Tag>
  );
};

/* =====================================================
   UTILITY: Fade in from below
   ===================================================== */
const FadeUp = ({ children, delay = 0, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

/* =====================================================
   FULL-SCREEN MENU OVERLAY
   ===================================================== */
const MenuOverlay = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="menu-overlay"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <button className="menu-close" onClick={onClose}>CLOSE</button>
          <nav>
            <ul className="menu-overlay__nav">
              {data.nav.links.map((link, i) => (
                <li key={i}>
                  <motion.a
                    href="#"
                    onClick={onClose}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.06 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* =====================================================
   SIDEBAR (RIGHT)
   ===================================================== */
const Sidebar = ({ onMenuOpen, isDark }) => (
  <div className={`sidebar ${isDark ? 'sidebar--dark' : ''}`}>
    <div className="sidebar__top">
      <button
        className="hamburger-wrapper"
        onClick={onMenuOpen}
        aria-label="Open menu"
      >
        <span className="hamburger-text">MENU</span>
        <div className="hamburger">
          <span />
          <span />
          <span />
        </div>
      </button>
    </div>
    <div
      className="sidebar__vertical-text"
      style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)' }}
    >
      THE EMBODIED MAN INSTITUTE — EST. 2018
    </div>
    <div className="sidebar__bottom">
      <ShoppingBag className="sidebar__icon" size={18} />
      <User className="sidebar__icon" size={18} />
    </div>
  </div>
);

/* =====================================================
   HERO SECTION
   ===================================================== */
const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <section className="hero" ref={containerRef}>
      <motion.div
        className="hero__bg"
        style={{
          backgroundImage: `url(${data.hero.image})`,
          y: bgY,
          scale: 1.15
        }}
      />
      <div className="hero__overlay" />

      <motion.div className="hero__text" style={{ y: textY }}>
        <RevealText className="display-massive" delay={0.05}>{data.hero.line1}</RevealText>
        <RevealText className="display-massive" delay={0.15}>{data.hero.line2}</RevealText>
        <RevealText className="display-massive" delay={0.25}>{data.hero.line3}</RevealText>
        <RevealText className="display-massive" delay={0.35}>{data.hero.line4}</RevealText>
      </motion.div>

      <div className="hero__cta">
        <FadeUp delay={0.6}>
          <p className="hero__tagline">{data.hero.tagline}</p>
        </FadeUp>
        <FadeUp delay={0.75}>
          <a href="#" className="btn btn-filled-white">{data.hero.cta}</a>
        </FadeUp>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-indicator__line" />
      </div>
    </section>
  );
};

/* =====================================================
   TICKER (scrolling marquee)
   ===================================================== */
const Ticker = () => {
  const items = [...data.ticker.items, ...data.ticker.items];
  return (
    <div className="ticker">
      <div className="ticker__track">
        {items.map((item, i) => (
          <span key={i} className="ticker__item">
            <span className="ticker__arrow">↑</span>
            {item}
          </span>
        ))}
        {items.map((item, i) => (
          <span key={`dup-${i}`} className="ticker__item">
            <span className="ticker__arrow">↑</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

/* =====================================================
   PROGRAMS GRID (like product cards)
   ===================================================== */
const ProgramsGrid = () => (
  <div className="programs-section">
    {/* Header card */}
    <div className="program-card program-card--header">
      <div className="eyebrow" style={{ color: '#555', marginBottom: '1rem' }}>
        OUR PROGRAMS
      </div>
      <div className="emblem">{data.nav.logo}</div>
    </div>

    {/* Program cards */}
    {data.programs.map((prog, i) => (
      <div key={i} className="program-card">
        {prog.image && (
          <div
            className="program-card__image"
            style={{ backgroundImage: `url(${prog.image})` }}
          />
        )}
        <h3 className="program-card__title">{prog.title}</h3>
        <div className="program-card__stats">
          {[
            { label: 'DURATION', value: prog.duration },
            { label: 'TYPE', value: prog.type },
            { label: 'FOCUS', value: prog.focus },
            { label: 'LEVEL', value: prog.level },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="program-card__label">{label}</div>
              <div className="program-card__value">{value}</div>
            </div>
          ))}
        </div>
      </div>
    ))}

    {/* Bottom ticker row */}
    <div className="ticker-row">
      <div className="ticker" style={{ flex: 1, height: '100%', background: '#111' }}>
        <div className="ticker__track">
          {[...data.ticker.items, ...data.ticker.items, ...data.ticker.items, ...data.ticker.items].map((item, i) => (
            <span key={i} className="ticker__item">
              <span className="ticker__arrow">↑</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* =====================================================
   SPLIT IMAGE + TEXT SECTION
   ===================================================== */
const SplitSection = ({ sectionData, reversed = false }) => {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imageYSecondary = useTransform(scrollYProgress, [0, 1], ['15%', '-15%']);

  return (
    <div className={`split-section ${reversed ? 'split-section--reverse' : ''}`}>
      <div className="split-section__image" ref={imageRef}>
        <motion.div
          className="split-section__image-bg"
          style={{ backgroundImage: `url(${sectionData.image})`, y: imageY, scale: 1.15 }}
        />
        {sectionData.imageSecondary && (
          <motion.div
            className="split-section__image-secondary"
            style={{ backgroundImage: `url(${sectionData.imageSecondary})`, y: imageYSecondary }}
          />
        )}
        {sectionData.badgeText && (
          <div className="split-section__badge">{sectionData.badgeText}</div>
        )}
      </div>

      <div className="split-section__content">
        <FadeUp delay={0}>
          <p className="eyebrow split-section__eyebrow">{sectionData.eyebrow}</p>
        </FadeUp>
        <RevealText className="display-medium split-section__title" as="h2">
          {sectionData.title}
        </RevealText>
        <FadeUp delay={0.1}>
          <p className="body-text split-section__description">{sectionData.description}</p>
          <div className="btn-group">
            <a href="#" className="btn btn-filled">{sectionData.cta}</a>
            <a href="#" className="btn btn-ghost">{sectionData.ctaSecondary}</a>
          </div>
        </FadeUp>
      </div>
    </div>
  );
};

/* =====================================================
   MISSION SECTION (Our Mission)
   ===================================================== */
const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY1 = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ['25%', '-25%']);

  return (
    <section className="mission-section" ref={ref}>
      <div className="mission-section__images">
        <motion.div 
          className="mission-section__image-primary"
          style={{ backgroundImage: `url(${data.mission.image})`, y: imageY1 }}
        />
        <motion.div 
          className="mission-section__image-secondary"
          style={{ backgroundImage: `url(${data.mission.imageSecondary})`, y: imageY2 }}
        />
      </div>
      <div className="mission-section__content">
        <FadeUp delay={0}>
          <p className="eyebrow" style={{ color: 'var(--mid-gray)', marginBottom: '2rem' }}>
            {data.mission.eyebrow}
          </p>
        </FadeUp>
        <motion.p
          className="mission-section__body"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {data.mission.body}
        </motion.p>
        <FadeUp delay={0.4}>
          <a href="#" className="mission-section__inline-btn">
            {data.mission.cta} <ArrowRight size={14} />
          </a>
        </FadeUp>
        <FadeUp delay={0.6}>
          <p className="mission-section__closing">
            {data.mission.closing}
          </p>
        </FadeUp>
      </div>
      <div className="mission-section__coordinates">
        {data.mission.coordinates}
      </div>
    </section>
  );
};

/* =====================================================
   BIG TEXT SECTION (Never Settle Down)
   ===================================================== */
const BigTextSection = () => {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section className="bigtext-section" ref={imageRef}>
      <RevealText>
        <span className="bigtext-section__word">{data.bigText.line1}</span>
      </RevealText>

      <div className="bigtext-section__middle">
        <div className="bigtext-section__steps-column">
          <FadeUp delay={0.2}>
            <ul className="bigtext-section__steps">
              {data.bigText.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </FadeUp>
        </div>
        <RevealText delay={0.1}>
          <span className="bigtext-section__word bigtext-section__middle-word text-outline">
            {data.bigText.line2}
          </span>
        </RevealText>
      </div>

      <div className="bigtext-section__aside">
        {data.bigText.image && (
          <motion.div 
            className="bigtext-section__image" 
            style={{ backgroundImage: `url(${data.bigText.image})`, y: imageY }}
          />
        )}
        <div className="bigtext-section__aside-content">
          <FadeUp delay={0.4} className="bigtext-section__descriptor">
            <p className="body-text">
              {data.bigText.descriptor}
            </p>
          </FadeUp>
          <FadeUp delay={0.5}>
            <a href="#" className="btn btn-filled">{data.bigText.cta}</a>
          </FadeUp>
        </div>
      </div>

      <RevealText delay={0.6}>
        <span className="bigtext-section__word" style={{ marginTop: '4rem' }}>{data.bigText.line3}</span>
      </RevealText>
    </section>
  );
};

/* =====================================================
   FOOTER
   ===================================================== */
const Footer = () => (
  <footer className="footer">
    <div className="footer__logo">{data.footer.logo}</div>
    <div className="footer__grid">
      <ul className="footer__links">
        {data.footer.links.map((link, i) => (
          <li key={i}><a href="#">{link}</a></li>
        ))}
      </ul>
      <div>
        <p className="eyebrow" style={{ color: '#555', marginBottom: '1rem' }}>
          CONNECT
        </p>
        <ul className="footer__links">
          {['Instagram', 'Facebook', 'YouTube', 'Podcast'].map((s, i) => (
            <li key={i}><a href="#">{s}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow" style={{ color: '#555', marginBottom: '1rem' }}>
          LOCATION
        </p>
        <p className="body-text" style={{ color: '#555', fontSize: '0.85rem', lineHeight: 1.7 }}>
          The Embodied Man Institute<br />
          Serving Men Globally<br />
          theembodiedmaninstitute.com
        </p>
      </div>
    </div>
    <p className="footer__copy">{data.footer.copyright}</p>
  </footer>
);

/* =====================================================
   APP ROOT
   ===================================================== */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarDark, setSidebarDark] = useState(true);

  // Track scroll to flip sidebar color on dark sections
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.hero');
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setSidebarDark(heroBottom > 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Fixed Left Promo Tab */}
      <div className="promo-tab">FORGE YOUR CHARACTER</div>

      {/* Fixed Logo Top Left */}
      <a
        href="#"
        className={`site-logo ${!sidebarDark ? 'site-logo--dark-mode' : ''}`}
      >
        <span className="logo-mark">
          <span /><span />
        </span>
      </a>

      {/* Right Sidebar */}
      <Sidebar onMenuOpen={() => setMenuOpen(true)} isDark={sidebarDark} />

      <main style={{ paddingRight: 'var(--sidebar-w)' }}>
        {/* 1. HERO */}
        <Hero />

        {/* 2. TICKER */}
        <Ticker />

        {/* 3. PROGRAMS GRID (like product cards) */}
        <ProgramsGrid />

        {/* 4. THE ACADEMY — Split (image left, text right) */}
        <SplitSection sectionData={data.academy} />

        {/* 5. OUR MISSION — dark section with images left and large copy right */}
        <MissionSection />

        {/* 6. THE BROTHERHOOD — Split reversed (text left, image right) */}
        <SplitSection sectionData={data.brotherhood} reversed />

        {/* 7. BIG TEXT — Off-white, massive "NEVER SETTLE DOWN" with steps */}
        <BigTextSection />

        {/* 8. FOOTER */}
        <Footer />
      </main>
    </>
  );
}
