import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, ArrowRight, CheckSquare, Square, Building2, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from './Reveal';

interface ProjectEstimatorProps {
  onScheduleConsultation: (details: {
    typology: string;
    area: number;
    location: string;
    drawingsStatus: string;
    features: string[];
    timeline: string;
  }) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onScheduleConsultation }) => {
  const [typology, setTypology] = useState<string>('residential');
  const [areaM2, setAreaM2] = useState<number>(1200);
  const [location, setLocation] = useState<string>('Magodo / Lagos Mainland');
  const [drawingsStatus, setDrawingsStatus] = useState<string>('ready');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Deep piling & geotechnical stabilization',
    'Board-formed architectural concrete',
  ]);

  const typologies = [
    { id: 'residential', label: 'Bespoke Residence / Villa', baseRate: 'Private Luxury' },
    { id: 'institutional', label: 'Institutional / School / Hospital', baseRate: 'Civic Scale' },
    { id: 'commercial', label: 'Commercial Headquarters / Plaza', baseRate: 'Enterprise' },
    { id: 'renovation', label: 'Master Renovation / Remodeling', baseRate: 'Restoration' },
  ];

  const locations = [
    'Magodo / Lagos Mainland',
    'Ikoyi / Victoria Island / Banana Island',
    'Lekki Phase 1 / Epe Expressway Corridor',
    'Eko Atlantic City / Coastal Shoreline',
    'Abuja FCT / Maitama / Guzape',
    'Other Nigerian Location',
  ];

  const drawingStatuses = [
    { id: 'ready', label: 'Full Architectural & Structural Blueprints Ready' },
    { id: 'concept', label: 'Concept Sketches / Need Structural Engineering' },
    { id: 'early', label: 'Early Stage / Need Architectural Design & Planning' },
  ];

  const featureOptions = [
    'Deep piling & geotechnical stabilization',
    'Board-formed architectural concrete',
    'Long-span post-tensioned cantilevers',
    'Floor-to-ceiling hurricane acoustic glazing',
    'Integrated solar microgrid & redundant power bunker',
    'Bespoke hardwood millwork & metal joinery',
  ];

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const calculateTimeline = () => {
    let months = 10;
    if (areaM2 > 800) months += 4;
    if (areaM2 > 2500) months += 6;
    if (selectedFeatures.length >= 3) months += 3;
    if (location.includes('Coastal') || location.includes('Eko Atlantic')) months += 2;
    return `${months} - ${months + 4} Months`;
  };

  const calculatedTimeline = calculateTimeline();

  const handleConsultSubmit = () => {
    const selectedTypologyObj = typologies.find((t) => t.id === typology);
    onScheduleConsultation({
      typology: selectedTypologyObj?.label || typology,
      area: areaM2,
      location,
      drawingsStatus: drawingStatuses.find((d) => d.id === drawingsStatus)?.label || drawingsStatus,
      features: selectedFeatures,
      timeline: calculatedTimeline,
    });
  };

  return (
    <section id="estimator" className="py-24 md:py-32 px-6 md:px-14 bg-[#FAF9F2] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 pb-6">
          <div>
            <ArchitecturalReveal>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-700 font-semibold font-mono block mb-2">
                Project Feasibility &amp; Scope Planner
              </span>
            </ArchitecturalReveal>
            <MaskReveal delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-light font-display uppercase tracking-tight text-[#141517]">
                Plan Your Build.
              </h2>
            </MaskReveal>
          </div>

          <ArchitecturalReveal delay={0.12} className="max-w-md text-xs md:text-sm text-stone-600 font-light leading-relaxed">
            Configure your intended project parameters below to evaluate structural feasibility, estimated execution timeframe, and schedule an on-site engineering review.
          </ArchitecturalReveal>
        </div>

        <DraftingLine className="bg-stone-200 mb-14" />

        {/* 2-Column Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Controls Form: 7 Columns */}
          <ArchitecturalReveal className="lg:col-span-7 space-y-8 bg-white p-6 md:p-8 border border-stone-200">
            {/* Step 1: Typology */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-3">
                01. Project Typology
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {typologies.map((t) => (
                  <motion.button
                    whileTap={{ scale: 0.99 }}
                    key={t.id}
                    type="button"
                    onClick={() => setTypology(t.id)}
                    className={`p-4 text-left border transition-all cursor-pointer ${
                      typology === t.id
                        ? 'bg-[#FAF9F2] border-amber-700 text-[#141517]'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold">{t.label}</span>
                      <Building2 className={`w-3.5 h-3.5 ${typology === t.id ? 'text-amber-700' : 'text-stone-400'}`} />
                    </div>
                    <span className="text-[11px] font-mono text-stone-500">{t.baseRate}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Step 2: Scale / Square Meters */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-mono uppercase tracking-widest text-stone-500">
                  02. Estimated Gross Floor Area
                </label>
                <div className="text-sm font-mono text-amber-700">
                  <span className="font-semibold text-base tabular-nums">{areaM2.toLocaleString()}</span> m²
                  <span className="text-stone-500 text-xs ml-2 tabular-nums">({Math.round(areaM2 * 10.764).toLocaleString()} sq. ft)</span>
                </div>
              </div>
              <input
                type="range"
                min="300"
                max="8000"
                step="50"
                value={areaM2}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-700"
              />
              <div className="flex justify-between text-[11px] font-mono text-stone-500 mt-2">
                <span>300 m² (Private Villa)</span>
                <span>2,500 m² (Estate / Campus)</span>
                <span>8,000 m² (Commercial Tower)</span>
              </div>
            </div>

            {/* Step 3: Location */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-3">
                03. Site Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3.5 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-white text-[#141517]">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 4: Drawings Status */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-3">
                04. Architectural Drawing Readiness
              </label>
              <div className="space-y-2">
                {drawingStatuses.map((ds) => (
                  <button
                    key={ds.id}
                    type="button"
                    onClick={() => setDrawingsStatus(ds.id)}
                    className={`w-full p-3 text-left border text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      drawingsStatus === ds.id
                        ? 'bg-[#FAF9F2] border-amber-700 text-[#141517] font-medium'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    <span>{ds.label}</span>
                    {drawingsStatus === ds.id && (
                      <motion.span
                        layoutId="drawing-status-dot"
                        className="w-2 h-2 rounded-full bg-amber-700"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: High-Precision Structural Features */}
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-3">
                05. High-Precision Structural Features
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat);
                  return (
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`p-3 text-left border text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#FAF9F2] border-stone-400 text-[#141517] font-medium'
                          : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                      )}
                      <span className="leading-snug">{feat}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </ArchitecturalReveal>

          {/* Real-time Feasibility Briefing: 5 Columns */}
          <ArchitecturalReveal delay={0.1} className="lg:col-span-5 flex flex-col justify-between bg-white border border-stone-200 p-6 md:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-700 font-semibold uppercase tracking-widest mb-4">
                <Calculator className="w-4 h-4" />
                <span>Scope Feasibility Briefing</span>
              </div>

              <h3 className="text-xl md:text-2xl font-light font-display text-[#141517] mb-6">
                Preliminary Engineering Matrix
              </h3>

              <div className="space-y-4 pb-6 border-b border-stone-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-600 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    Target Construction Duration:
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={calculatedTimeline}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                      className="font-mono text-[#141517] font-semibold tabular-nums"
                    >
                      {calculatedTimeline}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-stone-400" />
                    Geotechnical Zone:
                  </span>
                  <span className="font-mono text-[#141517] font-medium">
                    {location.includes('Lagos') || location.includes('Coastal')
                      ? 'Zone A (Alluvial/Coastal)'
                      : 'Zone B (Inland Soil)'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-600 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
                    Quality Benchmark:
                  </span>
                  <span className="font-mono text-amber-700 font-semibold">BS 8110 &amp; Eurocode 2</span>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 block">
                  Configured Scope Highlights ({selectedFeatures.length} items)
                </span>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  <AnimatePresence initial={false}>
                    {selectedFeatures.map((feat) => (
                      <motion.li
                        key={feat}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.22 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-amber-700 rounded-full shrink-0" />
                        <span>{feat}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConsultSubmit}
                className="w-full py-4 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Schedule On-Site Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
              <p className="text-[11px] text-stone-500 text-center font-light">
                Our Magodo engineering desk will prepare a technical review within 24 hours.
              </p>
            </div>
          </ArchitecturalReveal>
        </div>
      </div>
    </section>
  );
};
