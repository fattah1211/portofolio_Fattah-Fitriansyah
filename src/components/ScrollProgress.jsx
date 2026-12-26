import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#a855f7] shadow-[0_0_10px_rgba(139,92,246,0.75)]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
