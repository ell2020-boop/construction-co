import React from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Wrench, HardHat, Building } from 'lucide-react';
import { CAPABILITIES } from '../data/projects';
import { ProjectEstimator } from '../components/ProjectEstimator';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from '../components/Reveal';

export const CapabilitiesPage: React.FC = () => {
  const { navigate } = useRouter();
  const icons = [Building, HardHat, Shield, Wrench];

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-24">
      {/* Page Hero Split */}
      <section className="px-6 md:px-14 pt-12 pb-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold"
            >
              <span>Capabilities &amp; Disciplines</span>
              <span aria-hidden="true">·</span>
              <span>End-To-End Delivery</span>
            </motion.div>
            <MaskReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-display uppercase tracking-tight text-[#141517]">
                Capabilities.
              </h1>
            </MaskReveal>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="text-base md:text-xl text-stone-600 font-light max-w-2xl leading-relaxed"
            >
              From subsurface marine piling and post-tensioned cantilevers to schools, hospitals, and bespoke residential detailing—unified under one rigorous engineering standard.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-stone-200 bg-stone-100"
          >
            <motion.img
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
              src="/src/assets/images/project_commercial_pavilion_1796689495077.jpg"
              alt="Samanate commercial and civil engineering pavilion"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </section>

      {/* Disciplines Matrix */}
      <section className="py-24 px-6 md:px-14 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {CAPABILITIES.map((cap, index) => {
              const Icon = icons[index % icons.length];
              return (
                <ArchitecturalReveal key={cap.number} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                    className="h-full p-8 md:p-10 bg-[#FAF9F2] border border-stone-200 hover:border-stone-400 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <span className="text-xs font-mono text-amber-700 font-semibold uppercase tracking-widest">
                          {cap.number} / DISCIPLINE
                        </span>
                        <Icon className="w-5 h-5 text-stone-500" />
                      </div>

                      <h2 className="text-2xl font-light font-display text-[#141517] mb-4">
                        {cap.title}
                      </h2>

                      <p className="text-sm text-stone-600 font-light leading-relaxed mb-8">
                        {cap.description}
                      </p>

                      <div className="space-y-2.5 mb-8">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 block">
                          Deliverables
                        </span>
                        {cap.deliverables.map((item, i) => (
                          <div key={i} className="flex items-center gap-2.5 text-xs text-stone-700">
                            <Check className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-stone-200 flex items-center justify-between text-xs">
                      <span className="text-stone-500 font-mono">Standard Metric</span>
                      <span className="text-[#141517] font-mono font-semibold">{cap.metrics}</span>
                    </div>
                  </motion.div>
                </ArchitecturalReveal>
              );
            })}
          </div>

          <DraftingLine className="bg-stone-200 mb-12" />

          <ArchitecturalReveal>
            <div className="p-8 md:p-12 bg-[#F2EFE4] border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-light font-display text-[#141517]">
                  Have complex architectural blueprints ready for tender?
                </h3>
                <p className="text-xs md:text-sm text-stone-600 font-light">
                  Our engineering estimating team reviews structural drawings, constructability, and material procurement across Lagos and Nigeria.
                </p>
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/contact')}
                className="px-6 py-3.5 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Submit Drawings For Review
              </motion.button>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* Interactive Scope & Feasibility Planner */}
      <ProjectEstimator
        onScheduleConsultation={(details) => {
          navigate('/contact', details);
        }}
      />
    </div>
  );
};
