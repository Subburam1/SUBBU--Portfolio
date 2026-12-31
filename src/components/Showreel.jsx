import { useRef, useState } from "react";
import { Maximize, Pause, Play, Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import ScenePreview from "./ScenePreview.jsx";

export default function Showreel() {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");

  async function togglePlayback() {
    const video = videoRef.current;
    if (!profile.showreelUrl || !video) {
      setNotice("Showreel slot ready — add your video URL in src/data/portfolio.js.");
      return;
    }
    setNotice("");
    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Could not start the showreel video.", error);
        setNotice("This video could not play. Check the URL and browser-supported format.");
      }
    } else {
      video.pause();
    }
  }

  async function enterFullscreen() {
    if (!frameRef.current) return;
    if (document.fullscreenElement && !document.exitFullscreen) {
      setNotice("Fullscreen is not supported by this browser.");
      return;
    }
    if (!document.fullscreenElement && !frameRef.current.requestFullscreen) {
      setNotice("Fullscreen is not supported by this browser.");
      return;
    }
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await frameRef.current.requestFullscreen();
      }
    } catch (error) {
      console.error("Could not enter fullscreen mode.", error);
      setNotice("Fullscreen could not be opened. Check your browser permissions.");
    }
  }

  return (
    <section className="showreel-section section-shell" id="showreel" aria-labelledby="showreel-title">
      <Reveal className="section-heading showreel-heading">
        <div>
          <p className="eyebrow"><span>03</span> THE SIGNAL / SHOWREEL</p>
          <h2 id="showreel-title">A FEELING,<br /><span>IN MOTION.</span></h2>
        </div>
        <p className="section-intro">
          The best edit doesn’t just show you something.
          <br />It makes you <em>feel</em> something.
        </p>
      </Reveal>

      <Reveal className="showreel-frame-wrap" delay={0.08}>
        <div className={`showreel-frame${profile.showreelEmbedUrl ? " showreel-frame-instagram" : ""}`} ref={frameRef}>
          {profile.showreelEmbedUrl ? (
            <iframe
              className="showreel-embed"
              src={profile.showreelEmbedUrl}
              title="Subburam's Instagram reel"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : profile.showreelUrl ? (
            <video
              ref={videoRef}
              className="showreel-video"
              src={profile.showreelUrl}
              preload="none"
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onError={() => setNotice("The showreel URL could not be loaded. Check the file path or video format.")}
            />
          ) : (
            <ScenePreview kind="reelCover" className="showreel-preview" />
          )}
          {!profile.showreelEmbedUrl && (
            <>
              <div className="showreel-overlay" aria-hidden="true">
                <span className="showreel-watermark">SUBBURAM / VISUAL LAB</span>
                <span className="showreel-duration">16:9 <i /> ORIGINAL FOOTAGE SLOT</span>
              </div>
              <button
                className={`showreel-play${playing ? " is-playing" : ""}`}
                type="button"
                onClick={togglePlayback}
                aria-label={playing ? "Pause showreel" : profile.showreelUrl ? "Play showreel" : "Showreel video not configured"}
              >
                {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
              </button>
            </>
          )}
          <div className="showreel-controls">
            {!profile.showreelEmbedUrl && <span className="showreel-control-caption"><Volume2 size={14} /> SOUND ON / STORY FIRST</span>}
            <button type="button" onClick={enterFullscreen} aria-label="Toggle fullscreen">
              <Maximize size={17} />
            </button>
          </div>
          <AnimatePresence>
            {notice && (
              <motion.div
                className="showreel-notice"
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
              >
                <span>{notice}</span>
                <button type="button" onClick={() => setNotice("")} aria-label="Dismiss showreel message">×</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
      {profile.showreelLink && (
        <a className="text-link showreel-instagram-link" href={profile.showreelLink} target="_blank" rel="noreferrer">
          WATCH ON INSTAGRAM <Play size={14} />
        </a>
      )}
      <p className="media-note"><span className="orange-dot" /> {profile.showreelEmbedUrl ? "ORIGINAL INSTAGRAM REEL EMBEDDED" : profile.showreelUrl ? "ORIGINAL SHOWREEL CONNECTED" : "NO FOOTAGE ADDED YET — READY FOR YOUR ORIGINAL SHOWREEL"}</p>
    </section>
  );
}
