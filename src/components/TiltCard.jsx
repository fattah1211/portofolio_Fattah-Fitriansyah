import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const TiltCard = ({
  children,
  className = "",
  maxTilt = 6,
  glare = true,
  glareRounded = "rounded-2xl",
}) => {
  const ref = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22,
  });

  const glareBg = useTransform([x, y], ([latestX, latestY]) => {
    const px = Math.round(latestX * 100);
    const py = Math.round(latestY * 100);
    return `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.16) 0%, rgba(168, 85, 247, 0.06) 35%, transparent 70%)`;
  });

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCanTilt(fine.matches && !reduced.matches);
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseEnter = () => {
    if (canTilt) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative h-full w-full"
      >
        {children}
        {glare && canTilt && (
          <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 ${glareRounded}`}
            style={{
              background: glareBg,
              opacity: hovered ? 1 : 0,
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

export default TiltCard;
