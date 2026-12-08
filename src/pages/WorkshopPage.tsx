import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { MATERIAL_SHOWCASE } from '../data/projects';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal } from '../components/Reveal';

export const WorkshopPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState<number>(0);
  const activeMaterial = MATERIAL_SHOWCASE[selectedMaterialIndex];

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-24">
      {/* Page Hero */}
      <section className="px-6 md:px-14 pt-12 pb-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold"
            >
              <span>Materiality &amp; Workshop</span>
              <span aria-hidden="true">·</span>
              <span>Magodo Craft Studio</span>
            </motion.div>
            <MaskReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-display uppercase tracking-tight text-[#141517]">
                The Workshop.
              </h1>
            </MaskReveal>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="text-base md:text-xl text-stone-600 font-light max-w-2xl leading-relaxed"
            >
              Standard construction conceals flaws beneath paint and plaster. Our workshop celebrates authentic materials left exposed—board-formed concrete, blackened steel, and kiln-dried Nigerian hardwoods.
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
              src="/src/assets/images/craft_material_detailing_1796689495338.jpg"
              alt="Samanate Materiality and Joinery Workshop"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </section>

      {/* Interactive Material Specimen Selector */}
      <section className="py-24 px-6 md:px-14 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <ArchitecturalReveal className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {MATERIAL_SHOWCASE.map((mat, index) => {
                const isSelected = selectedMaterialIndex === index;
                return (
                  <motion.button
                    whileTap={{ scale: 0.99 }}
                    key={mat.title}
                    onClick={() => setSelectedMaterialIndex(index)}
                    className={`relative w-full text-left p-5 transition-colors duration-200 border cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF9F2] border-amber-700 shadow-sm'
                        : 'bg-white border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-700 font-semibold">
                        {mat.category}
                      </span>
                      <span className="text-[11px] font-mono text-stone-500">0{index + 1}</span>
                    </div>
                    <h2 className="text-base md:text-lg font-medium text-[#141517] font-display mb-1">
                      {mat.title}
                    </h2>
                    <p className="text-xs text-stone-600 line-clamp-2 font-light">
                      {mat.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="p-6 bg-[#F2EFE4] border border-stone-200 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMaterial.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-700 font-semibold uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Engineering Specification</span>
                  </div>
                  <p className="text-xs md:text-sm text-[#141517] font-mono">
                    {activeMaterial.spec}
                  </p>
                  <div className="text-[11px] text-stone-600 pt-2 border-t border-stone-300 flex justify-between">
                    <span>Facility / Sourcing:</span>
                    <span className="text-[#141517] font-medium">{activeMaterial.origin}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ArchitecturalReveal>

          <ArchitecturalReveal delay={0.12} className="lg:col-span-7 flex flex-col justify-between bg-[#FAF9F2] border border-stone-200 overflow-hidden relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8, ease: ARCHITECTURAL_EASE }}
                src="/src/assets/images/craft_material_detailing_1796689495338.jpg"
                alt="Tactile macro architectural junction between board-formed concrete, blackened steel and oak joinery"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1 pointer-events-none">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 block">
                  Macro Craftsmanship Detail
                </span>
                <h3 className="text-xl md:text-2xl font-light font-display">
                  Zero-Tolerance Material Intersections
                </h3>
                <p className="text-xs text-white/90 font-light max-w-lg">
                  Every junction between masonry, metal framing, and bespoke joinery is engineered with shadow gaps to accommodate thermal movement while maintaining razor-sharp geometric alignment.
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#F2EFE4] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-600">
              <span className="font-mono">Tested at Samanate Materials Lab · Magodo Studio</span>
              <motion.button
                whileHover={{ x: 2 }}
                onClick={() =>
                  navigate('/contact', {
                    typology: `Material Sample Request: ${activeMaterial.title}`,
                    location: 'Magodo Studio, Lagos',
                  })
                }
                className="text-[#141517] hover:text-amber-700 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Request Material Samples</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>
    </div>
  );
};
