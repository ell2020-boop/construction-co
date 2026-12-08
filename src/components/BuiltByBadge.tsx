import React, { useState, useEffect, useRef } from 'react';
import { Code2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from '../lib/router';

const CREATOR_INFO = {
  name: 'Fortune Allwell',
  email: 'fortuneallwell2020@gmail.com',
  portfolioUrl: 'https://Flameweave.vercel.app',
  siteLabel: 'Samanate Construction',
} as const;

export const BuiltByBadge: React.FC = () => {
  const { path } = useRouter();
  const [hasAppeared, setHasAppeared] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isContactFormVisible, setIsContactFormVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const pillButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Fade in with gentle slide-up 3 seconds after page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHasAppeared(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hide badge whenever the contact form is visible on screen
  useEffect(() => {
    let intersectionObserver: IntersectionObserver | null = null;
    let observedForm: Element | null = null;

    const attachObserver = () => {
      const formEl = document.querySelector('#contact form');
      if (formEl === observedForm) return;

      if (intersectionObserver) {
        intersectionObserver.disconnect();
        intersectionObserver = null;
      }

      observedForm = formEl;

      if (!formEl) {
        setIsContactFormVisible(false);
        return;
      }

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const anyVisible = entries.some((entry) => entry.isIntersecting);
          setIsContactFormVisible(anyVisible);
          if (anyVisible) {
            setIsExpanded(false);
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(formEl);
    };

    attachObserver();

    const mutationObserver = new MutationObserver(() => {
      attachObserver();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      if (intersectionObserver) {
        intersectionObserver.disconnect();
      }
    };
  }, [path]);

  // Close on Escape key or clicking/tapping outside the expanded card
  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
        window.requestAnimationFrame(() => pillButtonRef.current?.focus());
      }
    };

    const handlePointerDownOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDownOutside);
    document.addEventListener('touchstart', handlePointerDownOutside, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDownOutside);
      document.removeEventListener('touchstart', handlePointerDownOutside);
    };
  }, [isExpanded]);

  const mailtoHref = `mailto:${CREATOR_INFO.email}?subject=${encodeURIComponent(
    `Website inquiry (from ${CREATOR_INFO.siteLabel} site)`
  )}&body=${encodeURIComponent(
    `Hi ${CREATOR_INFO.name.split(' ')[0]},\n\nI saw the ${CREATOR_INFO.siteLabel} website and would like to inquire about getting a website built for my business.\n`
  )}`;

  const shouldRender = hasAppeared && !isContactFormVisible;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[12px] left-[12px] z-50 max-w-[calc(100vw-24px)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isExpanded ? (
              <motion.button
                key="collapsed-pill"
                ref={pillButtonRef}
                type="button"
                onClick={() => {
                  setIsExpanded(true);
                  window.requestAnimationFrame(() => closeButtonRef.current?.focus());
                }}
                aria-label={`Built by ${CREATOR_INFO.name}. Open website inquiry options`}
                aria-expanded={false}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-1.5 rounded-full bg-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.78)] backdrop-blur-sm text-[#F7F3E8] text-[12px] leading-none py-[7px] px-[12px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
              >
                <Code2 size={14} className="shrink-0" aria-hidden="true" />
                <span className="hidden min-[340px]:inline whitespace-nowrap">
                  Built by {CREATOR_INFO.name}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-card"
                role="dialog"
                aria-label={`Website inquiries for ${CREATOR_INFO.name}`}
                initial={{ opacity: 0, scale: 0.92, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'bottom left' }}
                className="w-[215px] bg-[#16241c] border border-[#F7F3E8]/20 rounded-[12px] p-[12px] shadow-xl text-[#F7F3E8]"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] leading-[1.35] text-[#F7F3E8] font-normal">
                    Want a website like this for your business?
                  </p>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      window.requestAnimationFrame(() => pillButtonRef.current?.focus());
                    }}
                    aria-label="Close developer card"
                    className="p-0.5 -mr-0.5 -mt-0.5 text-[#F7F3E8] opacity-70 hover:opacity-100 transition-opacity shrink-0 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[#A3E635]"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-[10px] flex flex-col gap-[6px]">
                  <a
                    href={mailtoHref}
                    className="w-full text-center text-[12px] leading-none font-medium p-[8px] rounded-[8px] bg-[#A3E635] hover:bg-[#b5ef52] text-[#0F2A1D] transition-colors"
                  >
                    Email me
                  </a>
                  <a
                    href={CREATOR_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center text-[12px] leading-none p-[8px] rounded-[8px] bg-transparent border border-[#F7F3E8]/40 hover:border-[#F7F3E8]/75 text-[#F7F3E8] transition-colors"
                  >
                    View my work
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
