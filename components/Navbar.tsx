import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_COMMUNITY_URL } from './lead';

interface NavbarProps {
  onNavigate: (page: string) => void;
  onConsult: () => void;
  currentPage: string;
}

const KNOWN_PAGES = ['home', 'personal', 'group', 'value', 'about', 'contact-page', 'privacy', 'terms', 'accessibility'];

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onConsult, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  // Every real page opens on a dark hero; only the 404 screen is light.
  const solid = isScrolled || !KNOWN_PAGES.includes(currentPage);
  const isActive = (href: string) => currentPage === href.replace('#', '');

  return (
    <>
      <nav
        aria-label="ניווט ראשי"
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${solid ? 'bg-ink/90 backdrop-blur-md border-b border-white/10 py-2.5' : 'bg-transparent py-5'}`}
      >
        <div className="container mx-auto px-5 md:px-10 flex items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home')} className="flex items-center group shrink-0" aria-label="צמד ברזל - בית">
            <span className="flex items-center gap-3 group-hover:scale-[1.03] transition-transform">
              <Logo variant="mark" className="h-11 md:h-12" />
              <span className="text-right leading-none">
                <span className="block font-black text-white text-xl md:text-2xl tracking-tight">צמד ברזל</span>
                <span className="block text-white/60 text-[0.7rem] md:text-xs font-medium mt-1">בונים ביטחון כלכלי</span>
              </span>
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`font-bold text-sm px-4 py-2 rounded-full transition-colors ${isActive(link.href) ? 'bg-gold text-ink' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 border border-white/15 hover:border-[#25D366] hover:text-[#25D366] px-5 py-2.5 rounded-full font-black text-sm transition-colors flex items-center gap-2"
            >
              <WhatsAppIcon size={16} />
              קהילת הווצאפ
            </a>
            <button
              onClick={onConsult}
              className="bg-gold text-ink px-6 py-2.5 rounded-full font-black text-sm transition-all hover:brightness-110 hover:shadow-lg hover:shadow-gold/20 active:scale-95 flex items-center gap-2"
            >
              <PhoneCall size={16} />
              לשיחת ייעוץ
            </button>
          </div>

          {/* Hamburger (tablet + mobile) */}
          <button
            className="lg:hidden text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10"
            aria-label="פתח תפריט"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="תפריט"
            className="fixed inset-0 bg-ink z-[110] flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <Logo className="h-20" />
              <button onClick={() => setMobileMenuOpen(false)} aria-label="סגור תפריט" className="text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                <X size={26} />
              </button>
            </div>

            <div className="flex flex-col text-right">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, link.href); }}
                  className={`display text-4xl py-3.5 text-right border-b border-white/10 flex items-baseline justify-between ${isActive(link.href) ? 'text-gold' : 'text-white'}`}
                >
                  {link.label}
                  <span className="font-inter text-sm font-bold text-white/30 tracking-normal">0{i + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="mt-auto pt-8 grid gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onConsult(); }}
                className="bg-gold text-ink py-4 rounded-2xl text-xl font-black flex items-center justify-center gap-3"
              >
                <PhoneCall size={20} />
                לשיחת ייעוץ
              </button>
              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#25D366] text-white py-4 rounded-2xl text-xl font-black flex items-center justify-center gap-3"
              >
                <WhatsAppIcon size={22} />
                קהילת הווצאפ
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
