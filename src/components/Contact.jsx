import { ArrowDownToLine, ArrowUpRight, Instagram, Linkedin, Mail, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolio.js";
import Magnetic from "./Magnetic.jsx";
import Reveal from "./Reveal.jsx";

const socialIcons = { LinkedIn: Linkedin, GitHub: Github, Instagram };

function ProfileLink({ label, href }) {
  const Icon = socialIcons[label];
  if (!href) {
    return (
      <span className="social-unavailable" aria-label={`${label} link not added`}>
        <Icon size={15} /> {label.toUpperCase()} <span>ADD LINK</span>
      </span>
    );
  }
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer">
      <Icon size={15} /> {label.toUpperCase()} <ArrowUpRight size={13} />
    </a>
  );
}

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="about-section section-shell" id="about" aria-labelledby="about-title">
        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="eyebrow"><span>08</span> THE PERSON / ABOUT</p>
            <h2 id="about-title">CURIOUS BY NATURE.<br /><span>CREATIVE BY CHOICE.</span></h2>
            <p>
              I’m <strong>Subburam</strong>, an Artificial Intelligence and Data Science
              student passionate about video editing, AI-powered creativity and
              visual storytelling.
            </p>
            <p>
              I enjoy transforming simple ideas into engaging visual experiences.
              I’m interested in exploring emerging AI technologies and understanding
              how they can change the future of content creation.
            </p>
            <p>
              My goal is to combine creativity, technology and storytelling to
              create meaningful digital experiences.
            </p>
            <div className="about-signoff">SUBBURAM <span>·</span> THANJAVUR, INDIA</div>
          </Reveal>
          <Reveal className="about-art" delay={0.1}>
            <div className="about-art-label"><span>PROFILE / 001</span><span>AI × STORY × MOTION</span></div>
            <div className="about-orbit orbit-a" aria-hidden="true" />
            <div className="about-orbit orbit-b" aria-hidden="true" />
            <div className="about-orbit orbit-c" aria-hidden="true" />
            <div className="about-monogram">S<span>.</span></div>
            <div className="about-art-foot"><span>IMAGINE<br />WHAT’S POSSIBLE.</span><span>◉ / 11° N</span></div>
          </Reveal>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
        <Reveal className="contact-panel">
          <div className="contact-orbit" aria-hidden="true" />
          <div className="contact-main">
            <p className="eyebrow"><span>09</span> THE NEXT FRAME / CONTACT</p>
            <h2 id="contact-title">HAVE A STORY?<br /><em>LET’S CREATE IT.</em></h2>
            <p>AI Research &amp; Video Editor internship application for CloseFuture — and for any good idea that needs a visual.</p>
            <Magnetic
              className="contact-button"
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Creative collaboration")}`}
              strength={0.08}
            >
              <Mail size={17} /> START A CONVERSATION <ArrowUpRight size={16} />
            </Magnetic>
          </div>
          <div className="contact-details">
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={15} /></a>
            <a className="contact-phone" href={`tel:${profile.phone}`}>{profile.phone}</a>
            <div className="social-list">
              {Object.entries(profile.socials).map(([label, href]) => (
                <ProfileLink key={label} label={label} href={href} />
              ))}
            </div>
            {profile.resumeUrl ? (
              <a className="resume-link" href={profile.resumeUrl} download>
                <ArrowDownToLine size={15} /> DOWNLOAD RESUME
              </a>
            ) : (
              <span className="resume-unavailable" aria-label="Resume download is not available">
                <ArrowDownToLine size={15} /> RESUME PDF / ADD FILE
              </span>
            )}
          </div>
        </Reveal>
        <motion.div
          className="contact-endline"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <span>THE NEXT FRAME IS YOURS.</span><span>SUBBURAM / VISUAL LAB <b>© {new Date().getFullYear()}</b></span>
        </motion.div>
      </section>
    </>
  );
}
