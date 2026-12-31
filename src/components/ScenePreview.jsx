import { ArrowUpRight, Aperture, Orbit, Play } from "lucide-react";
import { motion } from "framer-motion";

const visuals = {
  story: { glyph: "I", line: "A STORY, IN MOTION", icon: Aperture },
  experiment: { glyph: "∞", line: "NEW VISUAL TERRITORY", icon: Orbit },
  reel: { glyph: "9:16", line: "MADE FOR THE FEED", icon: Play },
  editing: { glyph: "CUT", line: "RHYTHM / FEEL / FLOW", icon: ArrowUpRight },
  reelCover: { glyph: "SHOWREEL", line: "YOUR FOOTAGE GOES HERE", icon: Play },
};

export default function ScenePreview({ kind = "story", className = "" }) {
  const visual = visuals[kind] ?? visuals.story;
  const Icon = visual.icon;

  return (
    <motion.div
      className={`scene-preview scene-${kind} ${className}`}
      data-cursor="preview"
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.65, ease: [0.2, 0.75, 0.2, 1] }}
      aria-label={`Graphic media placeholder: ${visual.line}`}
    >
      <div className="scene-backdrop" aria-hidden="true">
        <span className="scene-orb orb-one" />
        <span className="scene-orb orb-two" />
        <span className="scene-orb orb-three" />
        <span className="scene-rings" />
        <span className="scene-beam" />
      </div>
      <div className="scene-crosshair" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="scene-topline">
        <span><i /> VISUAL LAB / {kind === "reelCover" ? "SHOWREEL" : "MEDIA SLOT"}</span>
        <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="scene-center">
        {kind === "reelCover" && <span className="scene-play-mark"><Play size={19} fill="currentColor" /></span>}
        <span className="scene-glyph">{visual.glyph}</span>
      </div>
      <div className="scene-bottomline">
        <span>{visual.line}</span>
        <span>ORIGINAL MEDIA PENDING</span>
      </div>
      <div className="scene-index" aria-hidden="true">SL / 001</div>
    </motion.div>
  );
}
