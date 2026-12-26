import React from "react";

const BorderBeam = ({
  children,
  className = "",
  innerClassName = "",
  rounded = "rounded-2xl",
  duration = "6s",
}) => {
  return (
    <div className={`relative p-[1.5px] overflow-hidden ${rounded} ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[220%] aspect-square animate-border-beam"
        style={{
          animationDuration: duration,
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, #6366f1 290deg, #a855f7 325deg, #38bdf8 350deg, transparent 360deg)",
        }}
      />
      <div className={`relative z-10 h-full w-full ${rounded} ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
};

export default BorderBeam;
