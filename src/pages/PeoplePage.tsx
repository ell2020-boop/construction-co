import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Ruler, Hammer, ArrowUpRight, MapPin } from 'lucide-react';
import { LEADERSHIP_TEAM, CAREER_OPENINGS } from '../data/projects';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from '../components/Reveal';

export const PeoplePage: React.FC = () => {
  const { navigate } = useRouter();

  const pillars = [
    {
      index: '01',
      title: 'Geotechnical & Structural Rigor',
      icon: Ruler,
      description:
        'Lagos and coastal West Africa demand foundation engineering without compromise. We conduct exhaustive subsoil borehole testing, driven piling to solid bedrock, and hydraulic subterranean water barriers.',
      proof: '100% soil-verified load distribution on all foundations',
    },
    {
      index: '02',
      title: 'Artisanal Material Detailing',
      icon: Hammer,
      description:
        'We believe concrete is a finished architectural textile, not just a hidden structural core. From timber-grained board-formed concrete to cold-patinated steel and indigenous Iroko joinery, our craftspeople execute every seam.',
      proof: 'Dedicated in-house joinery & architectural metal studio',
    },
    {
      index: '03',
      title: 'Symbiotic Architect Collaboration',
      icon: Compass,
      description:
        'Our primary partner is the design architect. We never alter design intent for convenience; instead, our structural engineers solve the cantilevers, zero-thresholds, and glass spans that bring vision to life.',
      proof: 'Over 40 leading architectural practices partnered',
    },
    {
      index: '04',
      title: 'Environmental & Tropical Longevity',
      icon: ShieldCheck,
      description:
        'Designing for the humid tropics requires continuous airflow, passive thermal solar protection, salinity-resistant metallurgy, and resilient backup MEP infrastructure engineered for uncompromised longevity.',
      proof: 'Engineered for 80+ year structural resilience',
    },
  ];

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-24">
      {/* Bright Page Header with Architectural Inset */}
      <section className="px-6 md:px-14 pt-12 pb-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold"
            >
              <span>People &amp; Philosophy</span>
              <span aria-hidden="true">·</span>
              <span>Samanate Construction Limited</span>
            </motion.div>
            <MaskReveal>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light font-display uppercase tracking-tight text-[#141517]">
                People Built.
              </h1>
            </MaskReveal>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="text-base md:text-xl text-stone-600 font-light max-w-2xl leading-relaxed"
            >
              Every enduring structure begins with the structural engineers, project superintendents, and master craftspeople who refuse to compromise on millimeter tolerances.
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
              alt="Samanate craft detail and joinery"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </section>

      {/* Studio Manifesto & Heritage */}
      <section className="py-24 px-6 md:px-14 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ArchitecturalReveal className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold block">
              Our Ethos
            </span>
            <MaskReveal>
              <h2 className="text-3xl md:text-4xl font-light font-display uppercase tracking-tight text-[#141517]">
                Master Craftsmanship Built For Decades.
              </h2>
            </MaskReveal>
          </ArchitecturalReveal>

          <ArchitecturalReveal delay={0.12} className="lg:col-span-8 space-y-6">
            <p className="text-xl md:text-2xl text-stone-800 font-light leading-relaxed">
              &ldquo;Great buildings require more than standard construction. They demand an unyielding obsession with tolerance, materiality, and the living dialogue between raw structural concrete, warm hardwoods, and tropical light.&rdquo;
            </p>
            <p className="text-sm md:text-base text-stone-600 font-light leading-relaxed max-w-3xl">
              Headquartered at Plot 11 Adigun Avenue in Magodo, Lagos, Samanate Construction Limited brings together COREN-certified civil engineers, architectural detailers, and third-generation wood and metal artisans. Together, we safeguard our partner architects&apos; design intent from subsoil borehole testing through final brass hardware calibration.
            </p>
          </ArchitecturalReveal>
        </div>

        <div className="max-w-7xl mx-auto pt-16 mt-16">
          <DraftingLine className="bg-stone-200 mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => {
              const IconComponent = pillar.icon;
              return (
                <ArchitecturalReveal key={pillar.index} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                    className="h-full flex flex-col justify-between p-6 bg-[#FAF9F2] border border-stone-200 hover:border-stone-400 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
                          {pillar.index}.
                        </span>
                        <IconComponent className="w-4 h-4 text-amber-700" />
                      </div>
                      <h3 className="text-lg font-medium text-[#141517] mb-3 font-display">
                        {pillar.title}
                      </h3>
                      <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-light mb-6">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200">
                      <span className="text-[11px] text-amber-700 font-mono font-medium tracking-tight block">
                        {pillar.proof}
                      </span>
                    </div>
                  </motion.div>
                </ArchitecturalReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering & Craft Leadership */}
      <section className="py-24 px-6 md:px-14 bg-[#FAF9F2] border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <ArchitecturalReveal>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold block mb-2">
                Leadership &amp; Principals
              </span>
            </ArchitecturalReveal>
            <MaskReveal delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-light font-display uppercase tracking-tight text-[#141517]">
                Field-Tested Stewardship.
              </h2>
            </MaskReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <ArchitecturalReveal key={member.name} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                  className="p-8 bg-white border border-stone-200 hover:border-stone-400 transition-colors space-y-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500">
                    <span className="text-amber-700 uppercase tracking-wider font-medium">{member.discipline}</span>
                    <span>{member.tenure}</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-light font-display text-[#141517]">
                      {member.name}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-stone-500 mt-1">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-stone-600 font-light leading-relaxed pt-3 border-t border-stone-200">
                    {member.bio}
                  </p>
                </motion.div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-24 px-6 md:px-14 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8">
            <div>
              <ArchitecturalReveal>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold block mb-2">
                  Join The Practice
                </span>
              </ArchitecturalReveal>
              <MaskReveal delay={0.08}>
                <h2 className="text-3xl md:text-5xl font-light font-display uppercase tracking-tight text-[#141517]">
                  Where Careers Are Built.
                </h2>
              </MaskReveal>
            </div>
            <ArchitecturalReveal delay={0.1} className="text-xs md:text-sm text-stone-600 max-w-md font-light">
              We are continually looking for disciplined site engineers, architectural superintendents, and master craftspeople in Lagos.
            </ArchitecturalReveal>
          </div>

          <DraftingLine className="bg-stone-200 mb-10" />

          <div className="space-y-4">
            {CAREER_OPENINGS.map((role, idx) => (
              <ArchitecturalReveal key={role.title} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 md:p-8 bg-[#FAF9F2] border border-stone-200 hover:border-stone-400 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500">
                      <span className="text-amber-700 font-medium">{role.department}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {role.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{role.type}</span>
                    </div>
                    <h3 className="text-xl font-light font-display text-[#141517]">
                      {role.title}
                    </h3>
                    <p className="text-xs md:text-sm text-stone-600 font-light">
                      {role.summary}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      navigate('/contact', {
                        typology: `Career Application: ${role.title}`,
                        location: role.location,
                      })
                    }
                    className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors flex items-center gap-2 self-start md:self-center shrink-0 cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.button>
                </motion.div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
