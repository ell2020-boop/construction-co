import React from 'react';
import { motion } from 'motion/react';
import { ContactSection } from '../components/ContactSection';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const { prefill } = useRouter();

  return (
    <div className="bg-[#FAF9F2] text-[#141517] pt-28">
      <section className="px-6 md:px-14 pt-8 pb-8 border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
            className="space-y-3"
          >
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold">
              <span>Contact &amp; Inquiries</span>
              <span aria-hidden="true">·</span>
              <span>Magodo, Lagos State</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-light font-display uppercase tracking-tight text-[#141517]">
              Contact.
            </h1>
          </motion.div>
        </div>
      </section>

      <ContactSection initialDetails={prefill} />
    </div>
  );
};
