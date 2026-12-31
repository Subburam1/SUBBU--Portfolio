import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Plus, X } from "lucide-react";
import { projects } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import ScenePreview from "./ScenePreview.jsx";

function Media({ project, className = "" }) {
  if (project.embedUrl) {
    return (
      <iframe
        className={`project-instagram-embed ${className}`}
        src={project.embedUrl}
        title={`${project.title.replace("\n", " ")} Instagram Reel`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }
  if (!project.mediaUrl) return <ScenePreview kind={project.visual} className={className} />;
  if (project.mediaType === "image") {
    return <img className={`project-image ${className}`} src={project.mediaUrl} alt={`${project.title.replace("\n", " ")} original project artwork`} loading="lazy" />;
  }
  return <video className={`project-image ${className}`} src={project.mediaUrl} controls preload="none" playsInline aria-label={`${project.title.replace("\n", " ")} project video`} />;
}

function ProjectDialog({ project, onClose }) {
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKey(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = closeButtonRef.current?.closest("[role='dialog']");
      const focusable = dialog?.querySelectorAll("a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex='-1'])");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-dialog-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 30, scale: reduceMotion ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: reduceMotion ? 1 : 0.99 }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.2, 0.75, 0.2, 1] }}
      >
        <div className="project-dialog-top">
          <p className="eyebrow"><span>{project.number}</span> PROJECT NOTES / {project.category}</p>
          <button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
        </div>
        <div className={`project-dialog-media${project.embedUrl ? " project-dialog-media-instagram" : ""}`}><Media project={project} /></div>
        <h2 id="project-dialog-title">{project.title.replace("\n", " ")}</h2>
        <div className="project-dialog-facts">
          <div><span>CREATIVE CONCEPT</span><p>{project.concept}</p></div>
          <div><span>MY CONTRIBUTION</span><p>{project.contribution}</p></div>
          <div>
            <span>TOOLS USED</span>
            <p>{project.tools.length ? project.tools.join(" · ") : "Add tools after completing the project."}</p>
          </div>
        </div>
        {project.url && (
          <a className="text-link project-external-link" href={project.url} target="_blank" rel="noreferrer">
            WATCH ON INSTAGRAM <ArrowUpRight size={16} />
          </a>
        )}
        <p className="media-note"><span className="orange-dot" /> {project.embedUrl ? "ORIGINAL REEL EMBEDDED FROM INSTAGRAM" : "PROJECT PLACEHOLDER — REPLACE WITH YOUR OWN WORK"}</p>
      </motion.section>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);
  const reduceMotion = useReducedMotion();
  const closeDialog = useCallback(() => setSelectedProject(null), []);

  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow"><span>04</span> A FEW DIRECTIONS / WORK</p>
          <h2 id="work-title">SELECTED<br /><span>WORK.</span></h2>
        </div>
        <p className="section-intro">
          Three original Reels across storytelling, AI visuals and Ravi Gym.
          <em> Each video keeps its original portrait format.</em>
        </p>
      </Reveal>

      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.id} className={`project-row${index % 2 ? " project-row-reverse" : ""}`} delay={index * 0.04}>
            {project.embedUrl ? (
              <motion.div
                className="project-visual-button project-visual-instagram"
                role="group"
                aria-label={`${project.title.replace("\n", " ")} Instagram Reel`}
                whileHover={reduceMotion ? undefined : { scale: 1.012 }}
              >
                <Media project={project} className="project-visual" />
                <span className="project-visual-tag">INSTAGRAM REEL / {project.number}</span>
                <button
                  className="project-visual-open"
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open ${project.title.replace("\n", " ")} project notes`}
                >
                  <ArrowUpRight size={18} />
                </button>
              </motion.div>
            ) : (
              <motion.button
                className="project-visual-button"
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title.replace("\n", " ")} project details`}
                whileHover={reduceMotion ? undefined : { scale: 1.012 }}
              >
                <Media project={project} className="project-visual" />
                <span className="project-visual-tag">MEDIA SLOT / {project.number}</span>
                <span className="project-visual-open"><ArrowUpRight size={18} /></span>
              </motion.button>
            )}
            <div className="project-copy">
              <div className="project-meta"><span>{project.number} / {String(projects.length).padStart(2, "0")}</span><span>{project.category}</span></div>
              <h3>{project.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
              <p>{project.concept}</p>
              <div className="project-credit"><span>CONTRIBUTION</span><p>{project.contribution}</p></div>
              <button className="text-link" type="button" onClick={() => setSelectedProject(project)}>
                OPEN PROJECT NOTES <ArrowDownRight size={16} />
              </button>
              {project.tools.length > 0 && <span className="visually-hidden">Tools: {project.tools.join(", ")}</span>}
            </div>
          </Reveal>
        ))}
      </div>

      <p className="work-footnote"><Plus size={14} /> ORIGINAL INSTAGRAM REELS / TAP THE ARROW TO OPEN PROJECT NOTES.</p>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDialog project={selectedProject} onClose={closeDialog} />
        )}
      </AnimatePresence>
    </section>
  );
}
