import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle, Ruler, ShieldCheck, Layers, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from '../components/Reveal';

interface ProjectDetailPageProps {
  projectId: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId }) => {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'narrative' | 'engineering' | 'materials' | 'blueprint'>('narrative');

  const heroImageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroImageRef,
    offset: ['start end', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  const currentIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const resolvedIndex = currentIndex >= 0 ? currentIndex : 0;
  const prevProject = PROJECTS[(resolvedIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(resolvedIndex + 1) % PROJECTS.length];

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-24">
      {/* Bright Top Navigation Breadcrumb + Full-Bleed Architectural Plate */}
      <section className="px-6 md:px-14 pt-8 pb-12 border-b border-stone-200">
        <div className="max-w-7xl mx-auto space-y-8">
          <motion.button
            whileHover={{ x: -3 }}
            onClick={() => navigate('/built')}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-600 hover:text-amber-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Built Works</span>
          </motion.button>

          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-amber-700 font-semibold"
            >
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </motion.div>
            <MaskReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-display uppercase tracking-tight text-[#141517]">
                {project.title}
              </h1>
            </MaskReveal>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="text-lg md:text-xl text-stone-600 font-light"
            >
              {project.subtitle} · Architect Partner: {project.architect}
            </motion.p>
          </div>

          <div
            ref={heroImageRef}
            className="aspect-[16/9] w-full overflow-hidden border border-stone-200 bg-stone-100"
          >
            <motion.img
              initial={{ scale: 1.07, opacity: 0.85 }}
              animate={{ scale: 1.04, opacity: 1 }}
              transition={{ duration: 1.1, ease: ARCHITECTURAL_EASE }}
              style={{ y: heroParallaxY }}
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center will-change-transform"
            />
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="border-b border-stone-200 bg-white px-6 md:px-14 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Gross Floor Area', value: project.area, accent: false },
            { label: 'Architect Partner', value: project.architect, accent: false },
            { label: 'Location', value: project.location, accent: false },
            { label: 'Scope Executed', value: project.scope, accent: true },
          ].map((meta, idx) => (
            <ArchitecturalReveal key={meta.label} delay={idx * 0.06}>
              <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 block mb-1">
                {meta.label}
              </span>
              <p className={`text-sm font-medium ${meta.accent ? 'text-amber-700' : 'text-[#141517]'}`}>
                {meta.value}
              </p>
            </ArchitecturalReveal>
          ))}
        </div>
      </section>

      {/* Interactive Technical Dossier Tabs */}
      <section className="py-20 px-6 md:px-14">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="flex flex-wrap border-b border-stone-200 gap-2">
            {[
              { id: 'narrative', label: '01. Architectural Narrative' },
              { id: 'engineering', label: '02. Structural Engineering' },
              { id: 'materials', label: '03. Material Specifications' },
              { id: 'blueprint', label: '04. Blueprint Schematic' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`relative pb-3.5 px-4 text-xs uppercase tracking-widest font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#141517] font-semibold' : 'text-stone-500 hover:text-[#141517]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active && (
                    <motion.div
                      layoutId="dossier-tab-underline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-700"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'narrative' && (
              <motion.div
                key="narrative"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="space-y-8"
              >
                <p className="text-lg md:text-2xl text-stone-800 font-light leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <h2 className="text-xs font-mono uppercase tracking-widest text-amber-700 font-semibold">
                    Key Architectural &amp; Execution Highlights
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.highlights.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.45, ease: ARCHITECTURAL_EASE }}
                        whileHover={{ y: -2 }}
                        className="flex items-start gap-3 p-5 bg-white border border-stone-200 hover:border-stone-400 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span className="text-sm text-stone-700 font-light leading-relaxed">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'engineering' && (
              <motion.div
                key="engineering"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="space-y-6"
              >
                <div className="p-6 bg-white border border-stone-200 space-y-2">
                  <div className="flex items-center gap-2 text-amber-700">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest font-semibold">
                      Scope of Civil &amp; Structural Works
                    </span>
                  </div>
                  <p className="text-base text-stone-800 font-light">{project.scope}</p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-xs uppercase tracking-widest text-stone-500 font-mono">
                    Structural &amp; Geotechnical Feats
                  </h2>
                  <div className="space-y-3">
                    {project.structuralFeats.map((feat, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.07, duration: 0.45, ease: ARCHITECTURAL_EASE }}
                        className="p-5 bg-white border border-stone-200 flex items-start gap-3"
                      >
                        <Ruler className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <p className="text-sm text-stone-700 font-light">{feat}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'materials' && (
              <motion.div
                key="materials"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.materials.map((mat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.45, ease: ARCHITECTURAL_EASE }}
                      whileHover={{ y: -2 }}
                      className="p-6 bg-white border border-stone-200 hover:border-stone-400 transition-colors flex items-center justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-mono text-stone-500 uppercase block mb-1">
                          Material Spec 0{idx + 1}
                        </span>
                        <p className="text-base font-medium text-[#141517]">{mat}</p>
                      </div>
                      <Layers className="w-5 h-5 text-amber-700/80" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-stone-600 font-light leading-relaxed">
                  All raw aggregates, certified reinforcement steel, marine timber, and high-performance fenestration pass through Samanate&apos;s batch quality control in Lagos prior to site assembly.
                </p>
              </motion.div>
            )}

            {activeTab === 'blueprint' && (
              <motion.div
                key="blueprint"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="space-y-4"
              >
                <div className="p-6 md:p-8 bg-[#0E294B] border border-[#1B4272] text-blue-50 space-y-5">
                  <div className="flex items-center justify-between border-b border-blue-400/30 pb-3">
                    <div className="font-mono text-xs text-blue-200 uppercase tracking-widest">
                      Structural Section Plan · DWG #{project.id.toUpperCase().slice(0, 10)}
                    </div>
                    <span className="text-[10px] font-mono text-blue-200">Scale: 1:100 @ A1</span>
                  </div>

                  {/* Self-Drafting Animated SVG Blueprint */}
                  <div className="w-full h-64 md:h-80 flex items-center justify-center border border-dashed border-blue-300/40 bg-[#091D36] relative overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 600 240">
                      <defs>
                        <pattern id="detail-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path
                            d="M 30 0 L 0 0 0 30"
                            fill="none"
                            stroke="rgba(147, 197, 253, 0.18)"
                            strokeWidth="0.8"
                          />
                        </pattern>
                      </defs>
                      <rect width="600" height="240" fill="url(#detail-grid)" />
                      <motion.path
                        d="M 80 180 L 80 80 L 260 80 L 260 40 L 480 40 L 480 180 Z"
                        fill="none"
                        stroke="#93c5fd"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.3, ease: ARCHITECTURAL_EASE }}
                      />
                      <motion.line
                        x1="80"
                        y1="180"
                        x2="520"
                        y2="180"
                        stroke="#e0f2fe"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: ARCHITECTURAL_EASE }}
                      />
                      {[120, 200, 320, 440].map((xPos, i) => (
                        <motion.line
                          key={xPos}
                          x1={xPos}
                          y1="180"
                          x2={xPos}
                          y2="230"
                          stroke="#60a5fa"
                          strokeWidth="2"
                          strokeDasharray="4 2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6, delay: 0.6 + i * 0.12, ease: ARCHITECTURAL_EASE }}
                        />
                      ))}
                      <motion.line
                        x1="260"
                        y1="40"
                        x2="480"
                        y2="40"
                        stroke="#fbbf24"
                        strokeWidth="2.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.75, delay: 0.9, ease: ARCHITECTURAL_EASE }}
                      />
                      <motion.text
                        x="305"
                        y="30"
                        fill="#fbbf24"
                        fontSize="11"
                        fontFamily="monospace"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.15, duration: 0.4 }}
                      >
                        POST-TENSIONED CANTILEVER SLAB
                      </motion.text>
                      <motion.text
                        x="130"
                        y="215"
                        fill="#93c5fd"
                        fontSize="10"
                        fontFamily="monospace"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.05, duration: 0.4 }}
                      >
                        DRIVEN PILES TO BEDROCK (-28.0M)
                      </motion.text>
                    </svg>
                  </div>

                  <div className="flex items-center justify-between text-xs text-blue-200 font-mono">
                    <span>Samanate Engineering Review: Verified</span>
                    <span>Tolerance: ±2.0mm</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <DraftingLine className="bg-stone-200" />

          {/* Direct Project Consultation CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-light font-display text-[#141517]">
                Planning a project with similar architectural demands?
              </h3>
              <p className="text-xs text-stone-600 font-light">
                Request a constructability review with our Magodo engineering principals.
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                navigate('/contact', {
                  typology: `Similar to ${project.title}`,
                  location: project.location,
                  features: project.materials,
                })
              }
              className="px-6 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Consult On Similar Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Previous / Next Project Switcher */}
      <section className="border-t border-stone-200 bg-white grid grid-cols-1 md:grid-cols-2">
        <a
          href={`/built/${prevProject.id}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/built/${prevProject.id}`);
          }}
          className="group p-10 md:p-14 border-b md:border-b-0 md:border-r border-stone-200 hover:bg-[#FAF9F2] transition-colors flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 flex items-center gap-2">
              <ArrowLeft className="w-3.5 h-3.5 text-amber-700 transform group-hover:-translate-x-1 transition-transform" />
              <span>Previous Work</span>
            </span>
            <p className="text-xl md:text-2xl font-light font-display text-[#141517] group-hover:text-amber-700 transition-colors">
              {prevProject.title}
            </p>
          </div>
        </a>

        <a
          href={`/built/${nextProject.id}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/built/${nextProject.id}`);
          }}
          className="group p-10 md:p-14 hover:bg-[#FAF9F2] transition-colors flex items-center justify-end text-right"
        >
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 flex items-center justify-end gap-2">
              <span>Next Work</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-700 transform group-hover:translate-x-1 transition-transform" />
            </span>
            <p className="text-xl md:text-2xl font-light font-display text-[#141517] group-hover:text-amber-700 transition-colors">
              {nextProject.title}
            </p>
          </div>
        </a>
      </section>
    </div>
  );
};
