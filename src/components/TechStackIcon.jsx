import React from 'react';
import SpotlightCard from './SpotlightCard';

const TechStackIcon = ({ TechStackIcon, Language }) => {
  return (
    <SpotlightCard
      className="group h-full p-5 sm:p-6 rounded-2xl bg-slate-800/50 hover:bg-slate-800/75 border border-white/10 hover:border-purple-500/40 transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.03] cursor-pointer shadow-lg hover:shadow-purple-500/15"
      spotlightColor="rgba(99, 102, 241, 0.24)"
    >
      <div className="relative z-10">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-50 blur transition duration-300"></div>
        <img 
          src={TechStackIcon} 
          alt={`${Language} icon`} 
          className="relative h-14 w-14 md:h-16 md:w-16 object-contain transform transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <span className="relative z-10 text-slate-300 font-semibold text-sm md:text-base tracking-wide text-center group-hover:text-white transition-colors duration-300">
        {Language}
      </span>
    </SpotlightCard>
  );
};

export default TechStackIcon; 