import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, MaskReveal, DraftingLine } from './Reveal';

interface ContactSectionProps {
  initialDetails?: {
    typology?: string;
    area?: number;
    location?: string;
    drawingsStatus?: string;
    features?: string[];
    timeline?: string;
  } | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialDetails }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: initialDetails?.typology || 'Residential Villa',
    location: initialDetails?.location || 'Magodo, Lagos',
    message: initialDetails
      ? `Project Brief:\n${initialDetails.area ? `- Scale: ${initialDetails.area} m²\n` : ''}${initialDetails.drawingsStatus ? `- Drawing Status: ${initialDetails.drawingsStatus}\n` : ''}${initialDetails.timeline ? `- Target Timeline: ${initialDetails.timeline}\n` : ''}${initialDetails.features && initialDetails.features.length > 0 ? `- Selected Specifications: ${initialDetails.features.join(', ')}` : ''}`.trim()
      : '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialDetails) {
      setIsSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        projectType: initialDetails.typology || prev.projectType,
        location: initialDetails.location || prev.location,
        message: `Project Brief:\n${initialDetails.area ? `- Scale: ${initialDetails.area} m²\n` : ''}${initialDetails.drawingsStatus ? `- Drawing Status: ${initialDetails.drawingsStatus}\n` : ''}${initialDetails.timeline ? `- Target Timeline: ${initialDetails.timeline}\n` : ''}${initialDetails.features && initialDetails.features.length > 0 ? `- Selected Specifications: ${initialDetails.features.join(', ')}` : ''}`.trim(),
      }));
    }
  }, [initialDetails]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-14 bg-[#FAF9F2] relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Office Details, Operating Hours & Google Maps */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <ArchitecturalReveal>
                <span className="text-xs uppercase tracking-[0.25em] text-amber-700 font-semibold font-mono block mb-2">
                  Studio &amp; Project Office
                </span>
              </ArchitecturalReveal>
              <MaskReveal delay={0.08}>
                <h2 className="text-3xl md:text-5xl font-light font-display uppercase tracking-tight text-[#141517] mb-6">
                  Start The Dialogue.
                </h2>
              </MaskReveal>
              <ArchitecturalReveal delay={0.14}>
                <p className="text-sm text-stone-600 font-light leading-relaxed">
                  Whether you are an architect seeking an uncompromising builder partner or a private client developing a marquee residence, our engineering desk in Magodo is at your service.
                </p>
              </ArchitecturalReveal>
            </div>

            <DraftingLine className="bg-stone-200" />

            {/* Physical Location Details */}
            <div className="space-y-6">
              <ArchitecturalReveal delay={0.08} className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-stone-200 text-amber-700 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs md:text-sm">
                  <p className="font-semibold text-[#141517] font-display">Lagos Studio &amp; Headquarters</p>
                  <p className="text-stone-600 leading-relaxed font-light">
                    Plot 11 Adigun Avenue, Ayodele Ipaye Street, Magodo, Lagos State, Nigeria
                  </p>
                  <p className="text-[11px] font-mono text-stone-500">GPS: 6.6336° N, 3.3871° E</p>
                  <a
                    href="https://maps.app.goo.gl/G7HcAhYzFxhg1o9A9"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-700 hover:text-amber-800 font-medium text-xs pt-1 transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </ArchitecturalReveal>

              <ArchitecturalReveal delay={0.14} className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-stone-200 text-amber-700 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs md:text-sm">
                  <p className="font-semibold text-[#141517] font-display">Operating Hours</p>
                  <div className="text-stone-600 space-y-0.5 font-light">
                    <p>Monday – Friday: 8:00 AM – 5:00 PM</p>
                    <p>Saturday: 10:00 AM – 4:00 PM</p>
                    <p className="text-stone-400">Sunday: Closed</p>
                  </div>
                </div>
              </ArchitecturalReveal>

              <ArchitecturalReveal delay={0.2} className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-stone-200 text-amber-700 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs md:text-sm">
                  <p className="font-semibold text-[#141517] font-display">Direct Inquiries</p>
                  <p className="text-stone-700 font-mono">+234 (0) 803 300 4567</p>
                  <p className="text-stone-700 font-mono">+234 (0) 812 789 1234</p>
                </div>
              </ArchitecturalReveal>

              <ArchitecturalReveal delay={0.26} className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-stone-200 text-amber-700 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs md:text-sm">
                  <p className="font-semibold text-[#141517] font-display">Tenders &amp; Correspondence</p>
                  <p className="text-stone-600 font-light">projects@samanateconstruction.com</p>
                  <p className="text-stone-600 font-light">info@samanateconstruction.com</p>
                </div>
              </ArchitecturalReveal>
            </div>

            {/* Direct WhatsApp Quick Connect */}
            <ArchitecturalReveal delay={0.3}>
              <div className="p-5 bg-[#F2EFE4] border border-stone-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#141517]">Need an immediate site inspection?</p>
                  <p className="text-[11px] text-stone-600">Connect with our Lead Project Engineer</p>
                </div>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="https://wa.me/2348033004567?text=Hello%20Samanate%20Construction%20team,%20I%20would%20like%20to%20discuss%20a%20construction%20project"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-amber-700 hover:bg-amber-800 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </motion.a>
              </div>
            </ArchitecturalReveal>
          </div>

          {/* Right Column: Lead Capture & Consultation Form */}
          <ArchitecturalReveal delay={0.12} className="lg:col-span-7 bg-white border border-stone-200 p-8 md:p-10 shadow-[0_2px_16px_rgba(20,21,23,0.03)]">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                className="py-16 text-center space-y-4"
              >
                <motion.div
                  initial={{ scale: 0.6, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="inline-flex p-3 bg-amber-50 border border-amber-200 text-amber-700 mb-2"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-light font-display text-[#141517]">
                  Consultation Brief Transmitted
                </h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto font-light leading-relaxed">
                  Thank you, {formData.name}. Your project details have been received by the Samanate engineering office at Magodo, Lagos. A senior project director will reach out within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2.5 text-xs uppercase tracking-widest font-mono text-stone-600 hover:text-[#141517] border border-stone-300 hover:border-stone-500 transition-colors cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-1">
                    Project Consultation Form
                  </span>
                  <h3 className="text-2xl font-light font-display text-[#141517]">
                    Submit Project Drawings or Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Adebayo Adeleke"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="adebayo@studio.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 800 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                      Project Typology
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Luxury Residence / School"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                    Site Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Magodo Phase 2 / Ikoyi / Lekki / Abuja"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                    Project Scope &amp; Architectural Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your site parameters, architectural status, anticipated timeline or specific engineering requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F2] border border-stone-300 text-[#141517] text-xs md:text-sm focus:outline-none focus:border-amber-700 transition-colors font-light leading-relaxed"
                  />
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Transmitting Brief...' : 'Request Project Feasibility Consultation'}</span>
                </motion.button>

                <p className="text-[11px] text-stone-500 font-light text-center">
                  All drawings, structural calculations and site surveys are managed under strict nondisclosure.
                </p>
              </form>
            )}
          </ArchitecturalReveal>
        </div>
      </div>
    </section>
  );
};
