import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { toSlug } from "../utils/slug";
import SpotlightCard from "./SpotlightCard";
import TiltCard from "./TiltCard";
import BorderBeam from "./BorderBeam";
import Magnetic from "./Magnetic";

const CardProject = ({
  Img,
  Title,
  Description,
  Link: ProjectLink,
  id,
  TechStack = [],
  featured = false,
}) => {
  const handleLiveDemo = (e) => {
    if (!ProjectLink) {
      e.preventDefault();
      alert("Link live demo tidak tersedia");
    }
  };

  const handleDetails = (e) => {
    if (!id) {
      e.preventDefault();
      alert("Detail proyek tidak tersedia");
    }
  };

  if (featured) {
    return (
      <TiltCard maxTilt={4} glareRounded="rounded-2xl" className="group relative w-full max-w-5xl mx-auto">
        <BorderBeam
          rounded="rounded-2xl"
          duration="7s"
          className="shadow-2xl hover:shadow-purple-500/20 transition-shadow duration-500"
          innerClassName="bg-[#09061d]"
        >
          <SpotlightCard
            className="rounded-2xl bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-indigo-950/70 backdrop-blur-xl transition-all duration-500"
            spotlightColor="rgba(139, 92, 246, 0.22)"
          >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-7 items-center">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30 shadow-lg">
                <img
                  src={Img}
                  alt={Title}
                  className="w-full h-full object-cover aspect-video transform group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030014]/40 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  Proyek Unggulan
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent leading-tight">
                  {Title}
                </h3>

                <p className="text-gray-300/85 text-sm sm:text-base leading-relaxed">
                  {Description}
                </p>

                {TechStack.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {TechStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-indigo-200/90 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
                {ProjectLink ? (
                  <Magnetic strength={0.2}>
                    <a
                      href={ProjectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleLiveDemo}
                      className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] hover:opacity-95 text-white text-sm font-medium shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Magnetic>
                ) : (
                  <span className="text-gray-500 text-sm">
                    Demo Tidak Tersedia
                  </span>
                )}

                {id ? (
                  <Magnetic strength={0.2}>
                    <Link
                      to={`/project/${toSlug(Title)}`}
                      onClick={handleDetails}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-purple-400/40 text-white/90 text-sm font-medium transition-all duration-300 hover:scale-[1.02] active:scale-95"
                    >
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Magnetic>
                ) : (
                  <span className="text-gray-500 text-sm">
                    Detail Tidak Tersedia
                  </span>
                )}
              </div>
            </div>
          </div>
          </SpotlightCard>
        </BorderBeam>
      </TiltCard>
    );
  }

  return (
    <TiltCard maxTilt={5.5} glareRounded="rounded-2xl" className="group relative w-full h-full">
      <SpotlightCard
        className="h-full flex flex-col rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-indigo-950/50 backdrop-blur-lg border border-white/10 hover:border-purple-500/40 shadow-2xl hover:shadow-purple-500/15 transition-all duration-300"
        spotlightColor="rgba(139, 92, 246, 0.18)"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

        <div className="relative p-5 z-10 flex flex-col flex-1">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
            <img
              src={Img}
              alt={Title}
              className="w-full h-full object-cover aspect-video transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="mt-4 flex flex-col flex-1 space-y-3">
            <h3 className="text-xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              {Title}
            </h3>

            <p className="text-gray-300/80 text-sm leading-relaxed line-clamp-3">
              {Description}
            </p>

            {TechStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {TechStack.slice(0, 4).map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/5 text-indigo-200/90 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
                {TechStack.length > 4 && (
                  <span className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/5 text-gray-400 border border-white/10">
                    +{TechStack.length - 4}
                  </span>
                )}
              </div>
            )}

            <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-2">
              {ProjectLink ? (
                <a
                  href={ProjectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLiveDemo}
                  className="inline-flex items-center space-x-2 text-indigo-300 hover:text-indigo-200 transition-colors duration-200"
                >
                  <span className="text-sm font-medium">Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-gray-500 text-sm">
                  Demo Tidak Tersedia
                </span>
              )}

              {id ? (
                <Link
                  to={`/project/${toSlug(Title)}`}
                  onClick={handleDetails}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-400/40 text-white/90 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  <span className="text-sm font-medium">Detail</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="text-gray-500 text-sm">
                  Detail Tidak Tersedia
                </span>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
};

export default CardProject;
