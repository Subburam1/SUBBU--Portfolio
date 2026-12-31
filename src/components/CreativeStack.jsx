import { useState } from "react";
import { ArrowUpRight, AudioLines, Braces, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { creativeStack } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

const groups = [
  { title: "VIDEO EDITING", icon: AudioLines, note: "The cut, the rhythm, the feeling." },
  { title: "AI EXPLORATION", icon: Sparkles, note: "Curiosity first. Learn by investigating." },
  { title: "DEV / CREATIVE", icon: Braces, note: "A space to think, prototype and create." },
];

export default function CreativeStack() {
  const [activeGroup, setActiveGroup] = useState(groups[0].title);
  const active = groups.find((group) => group.title === activeGroup) ?? groups[0];
  const ActiveIcon = active.icon;

  function moveTab(event) {
    const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
    const activeTab = event.target.closest('[role="tab"]');
    const currentIndex = tabs.indexOf(activeTab);
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  }

  return (
    <section className="stack-section section-shell" id="stack" aria-labelledby="stack-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow"><span>07</span> THE TOOLKIT / CREATIVE STACK</p>
          <h2 id="stack-title">TOOLS ARE<br /><span>THE MEDIUM.</span></h2>
        </div>
        <p className="section-intro">
          An honest snapshot of the tools I use, the tools I’m learning and the
          tools I’m curious about.
        </p>
      </Reveal>

      <div className="stack-interface">
        <div className="stack-menu" role="tablist" aria-label="Creative tool categories" onKeyDown={moveTab}>
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <button
                key={group.title}
                className={`stack-menu-item${activeGroup === group.title ? " is-active" : ""}`}
                type="button"
                role="tab"
                tabIndex={activeGroup === group.title ? 0 : -1}
                id={`stack-tab-${index}`}
                aria-selected={activeGroup === group.title}
                aria-controls="stack-panel"
                onClick={() => setActiveGroup(group.title)}
              >
                <Icon size={17} strokeWidth={1.5} />
                <span>{group.title}</span>
                <ArrowUpRight size={14} />
              </button>
            );
          })}
        </div>
        <motion.div
          className="stack-display"
          key={activeGroup}
          id="stack-panel"
          role="tabpanel"
          aria-labelledby={`stack-tab-${groups.findIndex((group) => group.title === activeGroup)}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="stack-display-top">
            <span>VISUAL LAB / TOOL INVENTORY</span>
            <span><i /> {String(groups.findIndex((group) => group.title === activeGroup) + 1).padStart(2, "0")}—03</span>
          </div>
          <div className="stack-display-body">
            <div className="stack-display-icon"><ActiveIcon size={33} strokeWidth={1} /></div>
            <p className="eyebrow">CURRENT FOCUS</p>
            <h3>{active.title}</h3>
            <p className="stack-note">{active.note}</p>
            <div className="stack-tool-list">
              {creativeStack[activeGroup].map((tool, index) => (
                <motion.div
                  className="stack-tool"
                  key={tool.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.06 }}
                >
                  <span>{tool.name}</span><span>{tool.level}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <p className="stack-footnote">SKILL LEVELS ARE SHOWN ONLY WHERE PROVIDED. TOOL INTEREST IS NOT A CLAIM OF EXPERTISE.</p>
    </section>
  );
}
