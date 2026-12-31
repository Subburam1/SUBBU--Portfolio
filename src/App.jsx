import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Aperture } from "lucide-react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Contact from "./components/Contact.jsx";
import CreativeProcess from "./components/CreativeProcess.jsx";
import CreativeStack from "./components/CreativeStack.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import IntroScreen from "./components/IntroScreen.jsx";
import Magnetic from "./components/Magnetic.jsx";
import Navigation from "./components/Navigation.jsx";
import ProjectShowcase from "./components/ProjectShowcase.jsx";
import ResearchLab from "./components/ResearchLab.jsx";
import Reveal from "./components/Reveal.jsx";
import Showreel from "./components/Showreel.jsx";
import { profile } from "./data/portfolio.js";

function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section className="hero-section" id="home" ref={heroRef}>
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0 : 0.6 }}
          >
            <span className="live-dot" /> 02 / AI CREATIVE TECHNOLOGIST <i>/</i> VISUAL STORYTELLER
          </motion.p>
          <motion.h1
            className="hero-title"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.22, duration: reduceMotion ? 0 : 0.8, ease: [0.2, 0.75, 0.2, 1] }}
          >
            <span>THE FUTURE</span>
            <span className="hero-title-outline">IS VISUAL<span className="orange-period">.</span></span>
            <span className="hero-title-last">THE PROCESS IS</span>
            <span className="hero-title-creative">CREATIVE<span className="orange-period">.</span></span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.45, duration: reduceMotion ? 0 : 0.65 }}
          >
            Exploring the intersection of <strong>AI, storytelling, motion design</strong>
            {" "}and digital experiences.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.58, duration: reduceMotion ? 0 : 0.5 }}
          >
            <Magnetic className="action-primary" href="#work" strength={0.07}>
              VIEW MY WORK <ArrowUpRight size={16} />
            </Magnetic>
            <Magnetic className="action-secondary" href="#process" strength={0.07}>
              EXPLORE MY PROCESS <ArrowDownRight size={15} />
            </Magnetic>
          </motion.div>
        </div>

        <motion.div className="hero-artwork" style={reduceMotion ? undefined : { y: visualY, opacity: visualOpacity }}>
          <div className="hero-coordinate">11°00' N&nbsp; / &nbsp;78°09' E</div>
          <div className="hero-orbit orbit-outer" />
          <div className="hero-orbit orbit-middle" />
          <div className="hero-orbit orbit-inner" />
          <motion.div
            className="hero-emblem"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 48, ease: "linear", repeat: Infinity }}
          >
            <Aperture size={104} strokeWidth={0.7} />
          </motion.div>
          <div className="hero-signal"><span /> IDEA / IMAGE / IMPACT</div>
          <div className="hero-art-index">FIG. 001 <span>HUMAN × MACHINE</span></div>
          <div className="hero-side-note">A CREATIVE PRACTICE IN PROGRESS</div>
        </motion.div>

        <div className="hero-baseline">
          <span>01 — 09 <i>SCROLL TO EXPLORE</i></span>
          <a href="#showreel" aria-label="Scroll to showreel"><ArrowDown size={16} /></a>
          <span>{profile.location}</span>
        </div>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index}>{profile.tagline.toUpperCase()} <b>✳</b> STORY / SIGNAL / SENSATION <b>✳</b></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-wordmark" href="#home">SUBBURAM<span>.</span></a>
      <p>INDEPENDENT CREATIVE PRACTICE<br />AI / VIDEO / VISUAL STORYTELLING</p>
      <a className="back-to-top" href="#home">BACK TO THE BEGINNING <ArrowUpRight size={14} /></a>
    </footer>
  );
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const enterExperience = useCallback(() => setIntroOpen(false), []);

  useEffect(() => {
    if (!introOpen) document.querySelector(".hero-title")?.focus({ preventScroll: true });
  }, [introOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <IntroScreen open={introOpen} onEnter={enterExperience} />
      <div className="site-root" inert={introOpen} aria-hidden={introOpen}>
        <CustomCursor />
        <Navigation />
        <main>
          <Hero />
          <Showreel />
          <ProjectShowcase />
          <ResearchLab />
          <CreativeProcess />
          <CreativeStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
