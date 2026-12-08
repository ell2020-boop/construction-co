import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { useRouter } from '../lib/router';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="relative z-20 bg-[#F2EFE4] border-t border-stone-200 text-stone-600 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-300/80">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="text-xl md:text-2xl font-bold tracking-[0.22em] uppercase font-display text-[#141517] block"
            >
              Samanate
            </a>
            <p className="text-xs md:text-sm font-light text-stone-600 max-w-sm leading-relaxed">
              Master building and civil engineering construction company in Lagos, Nigeria. Partnering with forward-thinking architects to build one-of-a-kind residences, institutions, and commercial monuments.
            </p>
            <div className="flex items-center gap-2 text-xs text-stone-500 pt-2 font-mono">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              <span>Magodo, Lagos State · 6.6336° N, 3.3871° E</span>
            </div>
          </div>

          {/* Dedicated Pages Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141517] font-semibold block mb-4">
              Pages
            </span>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider font-medium">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-amber-700 transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="/people" onClick={(e) => handleLink(e, '/people')} className="hover:text-amber-700 transition-colors">
                  People &amp; Philosophy
                </a>
              </li>
              <li>
                <a href="/built" onClick={(e) => handleLink(e, '/built')} className="hover:text-amber-700 transition-colors">
                  Built Portfolio
                </a>
              </li>
              <li>
                <a href="/capabilities" onClick={(e) => handleLink(e, '/capabilities')} className="hover:text-amber-700 transition-colors">
                  Capabilities &amp; Planner
                </a>
              </li>
              <li>
                <a href="/craft" onClick={(e) => handleLink(e, '/craft')} className="hover:text-amber-700 transition-colors">
                  Materiality &amp; Workshop
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-amber-700 transition-colors">
                  Magodo Studio &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Office & Operations */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141517] font-semibold block mb-4">
              Magodo Project Office
            </span>
            <p className="text-xs text-stone-700 leading-relaxed">
              Plot 11 Adigun Avenue, Ayodele Ipaye Street,<br />
              Magodo Phase II, Lagos State, Nigeria
            </p>
            <div className="text-xs text-stone-600 pt-2 space-y-1">
              <p>Mon – Fri: 8:00 AM – 5:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <p className="text-stone-500">Sunday: Closed</p>
            </div>
            <div className="pt-2">
              <a
                href="https://maps.app.goo.gl/G7HcAhYzFxhg1o9A9"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-amber-700 hover:text-amber-800 font-medium transition-colors underline underline-offset-4"
              >
                Get Directions to Magodo Studio
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Samanate Construction Limited. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Building &amp; Civil Engineering</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-stone-600 hover:text-[#141517] transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <span className="uppercase tracking-widest font-mono text-[11px]">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-700" />
          </button>
        </div>
      </div>
    </footer>
  );
};
