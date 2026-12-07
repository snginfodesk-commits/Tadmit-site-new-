import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { submitLead } from './lead';

interface LeadFieldsProps {
  idPrefix: string;
  compact?: boolean;
  autoFocus?: boolean;
}

// The lead form itself (fields, states, submission). Shared by the contact section and the consult dialog.
const LeadFields: React.FC<LeadFieldsProps> = ({ idPrefix, compact = false, autoFocus = false }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead(formData.name, formData.phone);
      setStatus('success');
      setFormData({ name: '', phone: '' });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="h-full flex flex-col items-center justify-center text-center space-y-6 py-6"
      >
        <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center text-gold">
          <Send size={48} />
        </div>
        <h3 className="text-3xl font-black text-white">הפרטים נשלחו בהצלחה!</h3>
        <p className="text-white/60 text-lg">נציג מצמד ברזל יחזור אליך בהקדם.</p>
        <button onClick={() => setStatus('idle')} className="text-gold font-black underline underline-offset-8">
          שליחת פנייה נוספת
        </button>
      </motion.div>
    );
  }

  const inputClass =
    'w-full bg-white/5 border-2 border-white/10 rounded-2xl px-6 text-white placeholder:text-white/30 focus:border-gold outline-none transition-all text-right text-lg ' +
    (compact ? 'py-4' : 'py-5');

  return (
    <form onSubmit={handleSubmit} className={`text-right ${compact ? 'space-y-5' : 'space-y-6 md:space-y-8'}`}>
      <div className={`grid gap-5 ${compact ? '' : 'md:grid-cols-2 md:gap-8'}`}>
        <div className="space-y-3">
          <label htmlFor={`${idPrefix}-name`} className="text-white font-black text-sm tracking-wider block">שם מלא</label>
          <input
            id={`${idPrefix}-name`}
            required
            autoFocus={autoFocus}
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass}
            placeholder="הכנס שם מלא"
          />
        </div>
        <div className="space-y-3">
          <label htmlFor={`${idPrefix}-phone`} className="text-white font-black text-sm tracking-wider block">טלפון</label>
          <input
            id={`${idPrefix}-phone`}
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClass}
            placeholder="050-0000000"
          />
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="text-red-400 text-sm text-center">שגיאה בשליחה. אנא נסה שוב או צור קשר בטלפון.</p>
      )}

      <button
        disabled={status === 'loading'}
        className={`w-full bg-gold text-ink rounded-2xl font-black flex items-center justify-center gap-4 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-gold/10 ${compact ? 'py-4 text-xl' : 'py-4 md:py-6 text-xl md:text-2xl'}`}
      >
        {status === 'loading' ? 'שולח...' : 'שילחו לי פרטים עכשיו'}
        <Send size={24} />
      </button>
    </form>
  );
};

export default LeadFields;
