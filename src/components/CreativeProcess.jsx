import { ArrowRight, AudioLines, BrainCircuit, Clapperboard, ScanSearch, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { processStages } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

const icons = [ScanSearch, BrainCircuit, AudioLines, Clapperboard, Send];

export default function CreativeProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="process-section section-shell" id="process" aria-labelledby="process-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow"><span>06</span> THE METHOD / CREATIVE PROCESS</p>
          <h2 id="process-title">THOUGHT TO<br /><span>FEELING.</span></h2>
        </div>
        <p className="section-intro">
          Good tools help. A clear idea, an intentional edit and a real audience
          make the story.
        </p>
      </Reveal>

      <div className="process-flow">
        <svg className="process-connector" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M 28 62 C 115 62, 115 24, 200 24 S 295 98, 380 98 S 470 24, 560 24 S 660 98, 750 98 S 875 62, 972 62"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 7"
            initial={{ pathLength: 0, opacity: 0.3 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: reduceMotion ? 0 : 1.7, ease: "easeInOut" }}
          />
        </svg>
        <div className="process-stages">
          {processStages.map((stage, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={stage.title} className="process-stage" delay={index * 0.06}>
                <div className="process-node">
                  <span className="process-count">0{index + 1}</span>
                  <span className="process-icon"><Icon size={20} strokeWidth={1.4} /></span>
                  {index < processStages.length - 1 && <ArrowRight className="process-mobile-arrow" size={14} />}
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
      <p className="process-footnote"><span>✳</span> THE STORY LEADS. THE TOOLS FOLLOW.</p>
    </section>
  );
}
