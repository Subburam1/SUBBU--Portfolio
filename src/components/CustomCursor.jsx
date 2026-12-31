import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const x = useSpring(useMotionValue(-40), { stiffness: 520, damping: 38, mass: 0.4 });
  const y = useSpring(useMotionValue(-40), { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches || reduceMotion) return undefined;

    function move(event) {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target instanceof Element ? event.target : null;
      setActive(Boolean(target?.closest("a, button, [data-cursor]")));
    }

    function hide() {
      setVisible(false);
      setActive(false);
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor${active ? " is-active" : ""}`}
      animate={{ opacity: visible ? 1 : 0, scale: active ? 1.65 : 1 }}
      transition={{ duration: 0.16 }}
      style={{ x, y }}
    >
      <span />
    </motion.div>
  );
}
