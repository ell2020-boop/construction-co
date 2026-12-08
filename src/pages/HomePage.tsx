import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ChevronDown, ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/projects';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from '../components/Reveal';

const SLIDESHOW_IMAGES = [
  '/src/assets/images/hero_architectural_monolith_1796689493128.jpg',
  '/src/assets/images/project_atlantic_villa_1796689493498.jpg',
  '/src/assets/images/project_institutional_school_1796689494937.jpg',
  '/src/assets/images/project_commercial_pavilion_1796689495077.jpg',
];

interface StickyProjectPlateProps {
  project: Project;
  index: number;
  total: number;
  onOpenProject: (id: string) => void;
}

const StickyProjectPlate: React.FC<StickyProjectPlateProps> = ({
  project,
  index,
  total,
  onOpenProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.45, 1], [1.1, 1.0, 1.06]);
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], ['-3%', '0%', '3%']);
  const contentY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [48, 0, -32]);
  const contentOpacity = useTransform(scrollYProgress, [0.08, 0.28, 0.8, 0.96], [0.2, 1, 1, 0.4]);

  return (
    <div
      ref={containerRef}
      style={{ zIndex: index + 1 }}
      className="sticky top-0 h-screen w-full overflow-hidden bg-stone-900 border-t border-white/20"
    >
      <a
        href={`/built/${project.id}`}
        onClick={(e) => {
          e.preventDefault();
          onOpenProject(project.id);
        }}
        className="group relative block w-full h-full cursor-pointer"
      >
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.88] group-hover:brightness-95 group-hover:scale-[1.02] transition-all duration-700 ease-out"
          />
        </motion.div>

        {/* Measured Gradient Scrim for Guaranteed Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 group-hover:via-black/10 transition-colors duration-500" />

        {/* Editorial Index Marker Top-Left */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
          className="absolute top-24 left-6 md:left-14 z-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#FAF9F2]/90"
        >
          <span className="tabular-nums">0{index + 1} / 0{total}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
        </motion.div>

        {/* Bottom Corner Typography Lockup */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="absolute bottom-12 md:bottom-16 left-6 md:left-14 right-6 md:right-14 z-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-1.5">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light font-display uppercase tracking-tight text-[#FAF9F2] group-hover:text-amber-300 transition-colors duration-300">
              {project.title}
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-light font-display text-[#FAF9F2]/80">
              {project.location}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-mono text-[#FAF9F2] pb-1.5 border-b border-[#FAF9F2]/50 group-hover:border-amber-300 group-hover:text-amber-300 transition-colors self-start md:self-end">
            <span>Inspect Build</span>
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </div>
        </motion.div>
      </a>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const [slideIndex, setSlideIndex] = useState(0);
  const statementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToStatement = () => {
    statementRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF9F2] text-[#141517]">
      {/* 1. SPLIT-SCREEN ANIMATED HERO (100dvh) */}
      <section className="relative min-h-[100dvh] grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-stone-900">
        {/* Center 4px Vertical Cream Divider Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.95, ease: ARCHITECTURAL_EASE }}
          style={{ transformOrigin: 'top' }}
          className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[4px] bg-[#FAF9F2] z-20 pointer-events-none"
        />

        {/* LEFT HALF: PEOPLE */}
        <a
          href="/people"
          onClick={(e) => {
            e.preventDefault();
            navigate('/people');
          }}
          className="group relative min-h-[50dvh] md:min-h-[100dvh] flex flex-col justify-center items-center md:items-end px-8 md:pr-12 lg:pr-16 overflow-hidden border-b-4 md:border-b-0 border-[#FAF9F2] cursor-pointer"
        >
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.img
              initial={{ scale: 1.1, opacity: 0.6 }}
              animate={{ scale: 1.0, opacity: 1 }}
              transition={{ duration: 1.5, ease: ARCHITECTURAL_EASE }}
              src="/src/assets/images/craft_material_detailing_1796689495338.jpg"
              alt="Samanate master craftspeople and architectural joinery"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.76] group-hover:scale-105 group-hover:brightness-[0.86] transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/45" />
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-end text-center md:text-right pt-14 md:pt-0">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '-110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: ARCHITECTURAL_EASE }}
                className="text-5xl sm:text-7xl lg:text-[90px] font-normal font-display uppercase leading-[0.95] tracking-tight text-[#FAF9F2]"
              >
                People
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.55, ease: ARCHITECTURAL_EASE }}
              style={{ transformOrigin: 'right' }}
              className="w-16 h-[1px] bg-amber-300/80 mt-3 mb-2 hidden md:block"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease: ARCHITECTURAL_EASE }}
              className="mt-2 pb-1 border-b-2 border-[#FAF9F2] group-hover:border-amber-300 transition-colors"
            >
              <span className="text-sm md:text-base uppercase tracking-[0.2em] font-display text-[#FAF9F2] group-hover:text-amber-300 transition-colors">
                Our Craft &amp; Studio
              </span>
            </motion.div>
          </div>
        </a>

        {/* RIGHT HALF: BUILT (CROSS-FADING ARCHITECTURAL SLIDESHOW) */}
        <a
          href="/built"
          onClick={(e) => {
            e.preventDefault();
            navigate('/built');
          }}
          className="group relative min-h-[50dvh] md:min-h-[100dvh] flex flex-col justify-center items-center md:items-start px-8 md:pl-12 lg:pl-16 overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 z-0 overflow-hidden bg-stone-900">
            <AnimatePresence mode="sync">
              <motion.img
                key={SLIDESHOW_IMAGES[slideIndex]}
                src={SLIDESHOW_IMAGES[slideIndex]}
                alt="Samanate completed architectural structures"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.1, ease: 'easeInOut' },
                  scale: { duration: 5.5, ease: 'linear' },
                }}
                className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.8] group-hover:brightness-[0.9] transition-[filter] duration-500"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/45 z-[1]" />
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ x: 48, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: ARCHITECTURAL_EASE }}
                className="text-5xl sm:text-7xl lg:text-[90px] font-normal font-display uppercase leading-[0.95] tracking-tight text-[#FAF9F2]"
              >
                Built
              </motion.h2>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.65, ease: ARCHITECTURAL_EASE }}
              style={{ transformOrigin: 'left' }}
              className="w-16 h-[1px] bg-amber-300/80 mt-3 mb-2 hidden md:block"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease: ARCHITECTURAL_EASE }}
              className="mt-2 pb-1 border-b-2 border-[#FAF9F2] group-hover:border-amber-300 transition-colors"
            >
              <span className="text-sm md:text-base uppercase tracking-[0.2em] font-display text-[#FAF9F2] group-hover:text-amber-300 transition-colors">
                Explore Works
              </span>
            </motion.div>
          </div>

          {/* 5-second slideshow progress timer bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15 z-20">
            <motion.div
              key={slideIndex}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-amber-400/90"
            />
          </div>
        </a>

        {/* Animated Bottom Scroll Prompt */}
        <motion.button
          onClick={scrollToStatement}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.0, duration: 0.6 },
            y: { delay: 1.2, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.1 }}
          aria-label="Scroll to architectural statement"
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-30 p-3 text-[#FAF9F2] hover:text-amber-300 transition-colors cursor-pointer"
        >
          <ChevronDown className="w-7 h-7 stroke-[1.5]" />
        </motion.button>
      </section>

      {/* 2. BRIGHT EDITORIAL STATEMENT BAND */}
      <section
        ref={statementRef}
        className="relative z-10 bg-[#FAF9F2] py-24 md:py-36 px-6 md:px-14 border-t border-stone-200"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="space-y-6">
            <ArchitecturalReveal direction="up">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold">
                <span>Samanate Construction Limited</span>
                <span aria-hidden="true">·</span>
                <span>Magodo, Lagos</span>
              </div>
            </ArchitecturalReveal>

            <MaskReveal delay={0.1}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-light font-display uppercase tracking-tight text-[#141517] leading-[1.15] max-w-5xl text-wrap-balance">
                We partner with top architects to build one-of-a-kind residences, institutions, and monuments.
              </h2>
            </MaskReveal>
          </div>

          <DraftingLine delay={0.2} className="bg-stone-300/80" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-2">
            <ArchitecturalReveal delay={0.15} className="lg:col-span-7">
              <p className="text-base md:text-xl text-stone-700 font-light leading-relaxed">
                Operating out of Magodo, Lagos, Samanate has spent decades mastering heavy civil engineering and precision architectural building. We prioritize what matters most—our people, clients, and design partners—ensuring uncompromised structural permanence in every design we bring to life.
              </p>
            </ArchitecturalReveal>

            <ArchitecturalReveal delay={0.25} className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={() => navigate('/capabilities')}
                className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#141517] border border-stone-300 bg-white hover:border-amber-700 hover:text-amber-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18 }}
                onClick={() => navigate('/craft')}
                className="px-6 py-3 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>Material Workshop</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.button>
            </ArchitecturalReveal>
          </div>
        </div>
      </section>

      {/* 3. FULL-SCREEN STICKY CURTAIN-REVEAL PROJECT PLATES */}
      <section aria-label="Featured architectural projects" className="relative">
        {PROJECTS.map((project, index) => (
          <StickyProjectPlate
            key={project.id}
            project={project}
            index={index}
            total={PROJECTS.length}
            onOpenProject={(id) => navigate(`/built/${id}`)}
          />
        ))}
      </section>

      {/* 4. BRIGHT CLOSING EDITORIAL SECTION */}
      <section className="relative z-10 py-28 md:py-36 px-6 md:px-14 bg-[#FAF9F2] border-t border-stone-200">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <ArchitecturalReveal direction="up">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold block mb-2">
              Legacy &amp; Careers
            </span>
          </ArchitecturalReveal>

          <MaskReveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light font-display uppercase tracking-tight text-[#141517]">
              Where Careers &amp; Landmarks Are Built
            </h2>
          </MaskReveal>

          <div className="max-w-xs mx-auto">
            <DraftingLine delay={0.2} className="bg-amber-700/40" />
          </div>

          <ArchitecturalReveal delay={0.22} className="flex flex-wrap items-center justify-center gap-6 pt-2">
            <motion.a
              whileHover={{ y: -2 }}
              href="/people"
              onClick={(e) => {
                e.preventDefault();
                navigate('/people');
              }}
              className="text-base md:text-lg font-display uppercase tracking-widest text-[#141517] pb-1.5 border-b-2 border-[#141517] hover:text-amber-700 hover:border-amber-700 transition-colors"
            >
              Come Work With Us
            </motion.a>
            <span aria-hidden="true" className="text-stone-400">·</span>
            <motion.a
              whileHover={{ y: -2 }}
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="text-base md:text-lg font-display uppercase tracking-widest text-[#141517] pb-1.5 border-b-2 border-[#141517] hover:text-amber-700 hover:border-amber-700 transition-colors"
            >
              Discuss A Project
            </motion.a>
          </ArchitecturalReveal>
        </div>
      </section>
    </div>
  );
};
