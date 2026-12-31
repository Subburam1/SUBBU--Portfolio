import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, CircleDashed, FlaskConical, ScanSearch } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { researchAreas, researchTools } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

export default function ResearchLab() {
  const [activeId, setActiveId] = useState(researchTools[0].id);
  const activeTool = researchTools.find((tool) => tool.id === activeId) ?? researchTools[0];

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
    <section className="lab-section section-shell" id="lab" aria-labelledby="lab-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow"><span>05</span> THE UNKNOWN / AI RESEARCH LAB</p>
          <h2 id="lab-title">EXPLORING<br /><span>WHAT’S NEXT.</span></h2>
        </div>
        <p className="section-intro">
          Not a list of claims. A record of questions, experiments and the
          original work that comes from them.
        </p>
      </Reveal>

      <div className="lab-console">
        <div className="lab-sidebar">
          <div className="lab-sidebar-title"><FlaskConical size={15} /> RESEARCH AREAS</div>
          <ul className="research-area-list">
            {researchAreas.map((area, index) => (
              <li key={area}><span>0{index + 1}</span>{area}</li>
            ))}
          </ul>
          <div className="lab-status"><span className="status-pulse" /> OPEN LAB / NOTES IN PROGRESS</div>
        </div>

        <div className="lab-main">
          <div className="lab-tabs" role="tablist" aria-label="AI models to research" onKeyDown={moveTab}>
            {researchTools.map((tool, index) => (
              <button
                key={tool.id}
                id={`tab-${tool.id}`}
                className={`lab-tab${tool.id === activeId ? " is-active" : ""}`}
                type="button"
                role="tab"
                tabIndex={tool.id === activeId ? 0 : -1}
                aria-selected={tool.id === activeId}
                aria-controls="research-panel"
                onClick={() => setActiveId(tool.id)}
              >
                <span>0{index + 1}</span>{tool.name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.article
              key={activeTool.id}
              className="research-panel"
              id="research-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTool.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -7 }}
              transition={{ duration: 0.22 }}
            >
              <div className="research-panel-heading">
                <div>
                  <span className="research-discipline">{activeTool.discipline}</span>
                  <h3>{activeTool.name}<span className="orange-period">.</span></h3>
                </div>
                <span className="research-status"><CircleDashed size={13} /> {activeTool.status}</span>
              </div>
              <p className="research-purpose">{activeTool.purpose}</p>
              <div className="research-data-grid">
                <div className="research-data">
                  <span><ScanSearch size={13} /> MY RESEARCH NOTES</span>
                  <p>{activeTool.notes}</p>
                </div>
                <div className="research-data">
                  <span><ArrowUpRight size={13} /> ORIGINAL OUTPUT</span>
                  {activeTool.outputUrl ? (
                    activeTool.outputType === "image" ? (
                      <img className="research-output-image" src={activeTool.outputUrl} alt={`Original ${activeTool.name} experiment`} loading="lazy" />
                    ) : (
                      <video className="research-output-video" src={activeTool.outputUrl} controls preload="none" playsInline aria-label={`Original ${activeTool.name} experiment`} />
                    )
                  ) : (
                    <p>Original image / video output slot — add your own work here.</p>
                  )}
                </div>
              </div>
              <div className="research-panel-footer">
                <span><span className="status-pulse" /> EXPERIMENT NOT RECORDED</span>
                <span>EDIT IN <code>src/data/portfolio.js</code> <ArrowDownRight size={12} /></span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
      <p className="lab-disclaimer">MODEL STATUS IS UNTESTED. CAPABILITIES AND EXPERIMENT NOTES MUST BE VERIFIED AND ADDED BY THE CREATOR.</p>
    </section>
  );
}
