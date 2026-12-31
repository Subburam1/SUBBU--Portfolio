import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Aperture } from "lucide-react";
import Magnetic from "./Magnetic.jsx";

export default function IntroScreen({ open, onEnter }) {
  const reduceMotion = useReducedMotion();
  const enterButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    enterButtonRef.current?.focus();
    function handleKey(event) {
      if (event.key === "Escape") onEnter();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onEnter]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="intro-screen"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.035, transition: { duration: reduceMotion ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="intro-grain" aria-hidden="true" />
          <div className="intro-topline">
            <span><Aperture size={15} /> VISUAL LAB / 001</span>
            <span>PORTFOLIO / CLOSEFUTURE INTERNSHIP APPLICATION</span>
          </div>
          <div className="intro-center">
            <motion.p
              className="intro-kicker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.18, duration: 0.6 }}
            >
              AI CREATIVE TECHNOLOGIST
            </motion.p>
            <motion.h1
              id="intro-title"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 26, letterSpacing: "0.12em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "-0.075em" }}
              transition={{ delay: reduceMotion ? 0 : 0.28, duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              SUBBURAM<span className="intro-period">.</span>
            </motion.h1>
            <motion.div
              className="intro-rule"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.52, duration: reduceMotion ? 0 : 0.75, ease: "easeOut" }}
            />
            <motion.p
              className="intro-identity"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.6, duration: 0.5 }}
            >
              VISUAL STORYTELLER <span>·</span> AI &amp; VIDEO
            </motion.p>
            <motion.p
              className="intro-quote"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.72, duration: 0.6 }}
            >
              I DON’T JUST EDIT VIDEOS.<br />
              <em>I CREATE VISUAL EXPERIENCES.</em>
            </motion.p>
          </div>
          <div className="intro-bottomline">
            <span>THANJAVUR, INDIA</span>
            <Magnetic
              as={motion.button}
              ref={enterButtonRef}
              type="button"
              className="intro-enter"
              onClick={onEnter}
              strength={0.08}
            >
              ENTER EXPERIENCE <ArrowDownRight size={17} strokeWidth={1.5} />
            </Magnetic>
            <span>SCROLL TO EXPLORE <span className="intro-scroll-line" /></span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
