import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import LeadFields from './LeadFields';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_URL } from './lead';

interface ConsultModalProps {
  open: boolean;
  onClose: () => void;
}

// "לשיחת ייעוץ" opens this dialog in place, so the visitor leaves details without losing their spot on the page.
const ConsultModal: React.FC<ConsultModalProps> = ({ open, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  // Focus the first field automatically only with a mouse/keyboard; on touch it would pop the keyboard over the form
  const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lastFocused.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-ink/90 md:bg-ink/80 md:backdrop-blur-sm overflow-y-auto overscroll-contain"
        >
          {/* On phones the panel sits at the top and the overlay scrolls, so the on-screen keyboard never hides the submit button */}
          <div
            className="min-h-full flex items-start md:items-center justify-center p-3 pt-4 md:p-6"
            onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
          >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-title"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full md:max-w-lg bg-ink text-white border border-gold/25 rounded-[2rem] p-6 md:p-10 shadow-2xl text-right"
          >
            <button
              onClick={onClose}
              aria-label="סגור"
              className="absolute top-5 left-5 w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              <X size={22} />
            </button>

            <p className="eyebrow mb-2 md:mb-3">נהיה בקשר</p>
            <h2 id="consult-title" className="display text-3xl md:text-5xl mb-3 md:mb-4">לשיחת ייעוץ</h2>
            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-5 md:mb-8">
              אנחנו כאן כדי לענות על כל שאלה ולתאם שיחת ייעוץ אישית.
            </p>

            <LeadFields idPrefix="consult" compact autoFocus={finePointer} />

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-white/15 text-white font-black text-lg hover:border-[#25D366] hover:text-[#25D366] transition-colors"
            >
              <WhatsAppIcon size={22} />
              דברו איתנו בוואטסאפ
            </a>
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConsultModal;
