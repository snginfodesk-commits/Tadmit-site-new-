import React from 'react';
import LeadFields from './LeadFields';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_URL } from './lead';

const ContactForm: React.FC = () => {
  return (
    <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row-reverse w-full max-w-6xl mx-auto text-white glass">
      {/* Info Side (Gold - Right side in RTL) */}
      <div className="lg:w-2/5 p-8 md:p-12 lg:p-14 flex flex-col justify-center text-right text-ink" style={{ background: 'linear-gradient(135deg, #D4AF37, #48cae4)' }}>
        <h2 className="display text-5xl lg:text-6xl mb-8 lg:mb-12">בואו נבנה <br />עתיד יחד.</h2>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-5 justify-start hover:-translate-y-0.5 transition-transform group bg-ink/5 hover:bg-ink/10 rounded-2xl p-4"
        >
          <div className="w-14 h-14 shrink-0 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#25D366]/20">
            <WhatsAppIcon size={30} />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold tracking-widest opacity-60 mb-1">וואטסאפ</p>
            <p className="font-black text-2xl">דברו איתנו ישירות</p>
          </div>
        </a>
      </div>

      {/* Form Side */}
      <div className="lg:w-3/5 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
        <LeadFields idPrefix="contact" />
      </div>
    </div>
  );
};

export default ContactForm;
