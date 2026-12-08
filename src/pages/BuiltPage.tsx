import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, MaskReveal, DraftingLine } from '../components/Reveal';

export const BuiltPage: React.FC = () => {
  const { navigate } = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'residential', label: 'Private Residences' },
    { id: 'institutional', label: 'Civic & Institutional' },
    { id: 'commercial', label: 'Commercial Monuments' },
    { id: 'renovation', label: 'Master Renovation' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="pb-12 mb-12 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
            className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold"
          >
            <span>Selected Works</span>
            <span aria-hidden="true">·</span>
            <span>Portfolio Index</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <MaskReveal>
                <h1 className="text-4xl sm:text-6xl font-light font-display uppercase tracking-tight text-[#141517]">
                  Built.
                </h1>
              </MaskReveal>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: ARCHITECTURAL_EASE }}
                className="text-sm md:text-base text-stone-600 font-light leading-relaxed"
              >
                Building unique architecture requires innovative civil engineering and enduring partnerships with the finest craft trades. Explore our completed residential, institutional, and commercial works across Lagos and West Africa.
              </motion.p>
            </div>

            {/* Category Filter Tabs with Sliding Active Indicator */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer border ${
                      isActive
                        ? 'text-[#FAF9F2] border-[#141517]'
                        : 'text-stone-600 bg-white border-stone-200 hover:text-[#141517] hover:border-stone-400'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="built-filter-bg"
                        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                        className="absolute inset-0 bg-[#141517] border-b-2 border-amber-500 z-0"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <DraftingLine delay={0.2} className="bg-stone-200 mt-4" />
        </div>

        {/* Animated Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeaturedWide = index === 0 && activeCategory === 'all';
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  onClick={() => navigate(`/built/${project.id}`)}
                  className={`group cursor-pointer flex flex-col justify-between bg-white border border-stone-200 hover:border-stone-400 shadow-[0_2px_12px_rgba(20,21,23,0.03)] hover:shadow-[0_12px_32px_rgba(20,21,23,0.07)] transition-shadow ${
                    isFeaturedWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-stone-100 ${
                      isFeaturedWide ? 'aspect-[21/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-75 group-hover:opacity-60 transition-opacity" />

                    <div className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 backdrop-blur-md text-[#141517] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 text-amber-700" />
                    </div>

                    <div className="absolute bottom-4 left-6 right-6 z-10 flex items-center justify-between text-xs text-white">
                      <div className="flex items-center gap-2">
                        <span className="font-mono uppercase tracking-wider text-amber-300">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true" className="text-white/60">·</span>
                        <span className="text-white/90">{project.location}</span>
                      </div>
                      <span className="font-mono text-white/80">{project.year}</span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-between flex-grow space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h2 className="text-xl md:text-2xl font-light font-display text-[#141517] group-hover:text-amber-700 transition-colors">
                          {project.title}
                        </h2>
                        <span className="text-xs font-mono text-stone-500 shrink-0">{project.area}</span>
                      </div>
                      <p className="text-xs md:text-sm text-stone-600 font-light leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-stone-400 font-mono text-[11px]">Materials:</span>
                        {project.materials.slice(0, 3).map((mat, i) => (
                          <span key={mat} className="text-stone-700 font-normal">
                            {mat}
                            {i < 2 && project.materials.length > i + 1 ? ' ·' : ''}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 text-[#141517] group-hover:text-amber-700 font-medium text-xs">
                        <Layers className="w-3.5 h-3.5 text-amber-700" />
                        <span>Open Project Page</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};
