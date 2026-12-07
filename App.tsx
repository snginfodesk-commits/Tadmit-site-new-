
import React, { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CookieConsent from './components/CookieConsent';
import ScrollProgress from './components/ScrollProgress';
import MobileCtaBar from './components/MobileCtaBar';
import BuildingBackdrop from './components/BuildingBackdrop';
import SectionHeader from './components/SectionHeader';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Lazy load components not needed for initial paint
const Stats = lazy(() => import('./components/Stats'));
const Services = lazy(() => import('./components/Services'));
const Team = lazy(() => import('./components/Team'));
const MilitaryLectures = lazy(() => import('./components/MilitaryLectures'));
const MissionVision = lazy(() => import('./components/MissionVision'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const AccessibilityWidget = lazy(() => import('./components/AccessibilityWidget'));
const IsraeliMap = lazy(() => import('./components/IsraeliMap'));
const Timeline = lazy(() => import('./components/Timeline'));
const SubPageHero = lazy(() => import('./components/SubPageHero'));
const FAQ = lazy(() => import('./components/FAQ'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const TermsOfUse = lazy(() => import('./components/TermsOfUse'));
const AccessibilityStatement = lazy(() => import('./components/AccessibilityStatement'));
const CircularGallery = lazy(() => import('./components/CircularGallery'));
const CountUp = lazy(() => import('./components/CountUp'));
const StepVisuals = () => import('./components/StepVisuals');
const MeetingVisual = lazy(() => StepVisuals().then((m) => ({ default: m.MeetingVisual })));
const ResearchVisual = lazy(() => StepVisuals().then((m) => ({ default: m.ResearchVisual })));
const PresentationVisual = lazy(() => StepVisuals().then((m) => ({ default: m.PresentationVisual })));
const NegotiationVisual = lazy(() => StepVisuals().then((m) => ({ default: m.NegotiationVisual })));
const ProsVisual = lazy(() => StepVisuals().then((m) => ({ default: m.ProsVisual })));
const ContractVisual = lazy(() => StepVisuals().then((m) => ({ default: m.ContractVisual })));
const GroupFormationVisual = lazy(() => StepVisuals().then((m) => ({ default: m.GroupFormationVisual })));
const PresaleVisual = lazy(() => StepVisuals().then((m) => ({ default: m.PresaleVisual })));
const BuyingPowerVisual = lazy(() => StepVisuals().then((m) => ({ default: m.BuyingPowerVisual })));
const HandoverVisual = lazy(() => StepVisuals().then((m) => ({ default: m.HandoverVisual })));
const ConsultModal = lazy(() => import('./components/ConsultModal'));
const OtherPaths = lazy(() => import('./components/OtherPaths'));
import {
  FileText, Download, MessageCircle, Phone, Mail, Play,
  CheckCircle, Shield, Briefcase, Users, History, Gem, Handshake,
  ClipboardCheck, Search, Building, Key, Target, ArrowLeft, ShieldCheck, BookOpen
} from 'lucide-react';

const PATH_TO_PAGE: Record<string, string> = {
  '/privacy-policy': 'privacy',
  '/terms-of-service': 'terms',
};

const PAGE_TO_PATH: Record<string, string> = {
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [consultOpen, setConsultOpen] = useState(false);
  const openConsult = useCallback(() => setConsultOpen(true), []);
  const closeConsult = useCallback(() => setConsultOpen(false), []);

  // Core effect to reset scroll position on every page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Per-route SEO metadata: updates <title> and meta description on hash route change
  useEffect(() => {
    const seoMap: Record<string, { title: string; description: string }> = {
      home: {
        title: 'צמד ברזל | ליווי והשקעות נדל״ן בישראל - עמית גולד ונועם סדן',
        description: 'צמד ברזל - חברת ליווי והשקעות נדל״ן בישראל בראשות עמית גולד ונועם סדן, קצינים לשעבר. ליווי אישי, קבוצות רוכשים, מחשבון ROI וייעוץ מקצועי.'
      },
      personal: {
        title: 'ליווי אישי לרכישת דירה | צמד ברזל',
        description: 'ליווי מקצועי מבוסס נתונים לרכישת דירה: אפיון אישי, חקר שוק, מו״מ, ליווי משפטי וקבלת מפתח. מאת צמד ברזל - עמית גולד ונועם סדן.'
      },
      group: {
        title: 'קבוצות רוכשים בלעדיות | צמד ברזל',
        description: 'הצטרפו לקבוצת רוכשים של צמד ברזל וקבלו הנחות משמעותיות בנדל״ן. מינוף כוח הקנייה ומציאת פרויקטים בפרי-סייל.'
      },
      value: {
        title: 'מרכז הידע ומחשבון ROI נדל״ן | צמד ברזל',
        description: 'כלים, מדריכים ומחשבון ROI לחישוב כדאיות עסקת נדל״ן. למשקיעים מתחילים ומנוסים מבית צמד ברזל.'
      },
      about: {
        title: 'אודות צמד ברזל - עמית גולד ונועם סדן | קצינים לשעבר בנדל״ן',
        description: 'הסיפור של עמית גולד ונועם סדן, מייסדי צמד ברזל. ערכי הליבה: אמינות, שקיפות ומקצוענות בשטח. ליווי השקעות נדל״ן בערכים צבאיים.'
      },
      'contact-page': {
        title: 'צרו קשר | צמד ברזל - ליווי נדל״ן',
        description: 'צרו קשר עם צמד ברזל לתיאום שיחת ייעוץ. טלפון 054-8654555, מייל SNGinfodesk@gmail.com, מנחם בגין 121 תל אביב.'
      },
      privacy: { title: 'מדיניות פרטיות | צמד ברזל', description: 'מדיניות הפרטיות של אתר צמד ברזל - ironteam.co.il.' },
      terms: { title: 'תנאי שימוש | צמד ברזל', description: 'תנאי השימוש באתר צמד ברזל - ironteam.co.il.' },
      accessibility: { title: 'הצהרת נגישות | צמד ברזל', description: 'הצהרת הנגישות של אתר צמד ברזל - ironteam.co.il.' }
    };
    const meta = seoMap[currentPage] || seoMap.home;
    document.title = meta.title;
    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector) as HTMLMetaElement | null;
      if (el) el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [currentPage]);

  // Unified navigation function to prevent environment redirect issues
  const navigateTo = useCallback((page: string) => {
    const cleanPage = page.replace('#', '');
    setCurrentPage(cleanPage);
    const pathUrl = PAGE_TO_PATH[cleanPage];
    if (pathUrl) {
      window.history.pushState(null, '', pathUrl);
    } else {
      window.history.pushState(null, '', `/#${cleanPage}`);
    }
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      const pathPage = PATH_TO_PAGE[window.location.pathname];
      if (pathPage) {
        setCurrentPage(pathPage);
        return;
      }
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentPage(hash);
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    handleRouteChange(); // Initial check

    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const AnimatedCounter: React.FC<{ value: number; suffix: string; label: string }> = ({ value, suffix, label }) => {
    const [count, setCount] = React.useState(0);
    const [hasAnimated, setHasAnimated] = React.useState(false);
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!ref.current || hasAnimated) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const duration = 1800;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
          observer.disconnect();
        }
      }, { threshold: 0.3 });
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, [value, hasAnimated]);

    return (
      <div ref={ref} className="text-center">
        <div className="text-4xl md:text-5xl lg:text-6xl font-black text-gold mb-2">
          {count}{suffix}
        </div>
        <div className="text-white/60 font-bold text-sm md:text-base">{label}</div>
      </div>
    );
  };

  const SuccessStories = ({ category: _category }: { category: string }) => {
    const items = [
      { src: '/assets/לקוחות מרוצים 1.webp', rotate: '-2deg' },
      { src: '/assets/לקוחות מרוצים 2.webp', rotate:  '1.5deg' },
      { src: '/assets/לקוחות מרוצים 3.webp', rotate:  '2deg' },
      { src: '/assets/לקוחות מרוצים 4.webp', rotate: '-1.5deg' },
      { src: '/assets/happy-customers-5.webp', rotate: '1deg' },
      { src: '/assets/happy-customers-6.webp', rotate: '-1.5deg' },
      { src: '/assets/happy-customers-7.webp', rotate: '2deg' },
    ];
    const stats = [
      { value: 75, suffix: '+', label: 'עסקאות מוצלחות' },
      { value: 75, suffix: '+', label: 'לקוחות מרוצים' },
      { value: 5, suffix: '+', label: 'שנות פעילות' },
    ];
    return (
      <>
      <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-16 py-10 px-6 glass rounded-[2rem]">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl md:text-5xl lg:text-6xl font-black text-gold mb-2 font-inter">
              <CountUp to={stat.value} duration={2.5} delay={i * 0.15} className="font-inter" />
              <span>{stat.suffix}</span>
            </div>
            <div className="text-white/70 font-bold text-sm md:text-base">{stat.label}</div>
          </div>
        ))}
      </div>
      <div style={{ height: '500px' }}>
        <CircularGallery
          items={items.map(item => ({ image: item.src }))}
          bend={3}
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
        />
      </div>
      </>
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'personal':
        return (
          <motion.div key="personal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SubPageHero
              title="ליווי אישי"
              subtitle="ליווי מקצועי מבוסס נתונים, מותאם אישית לצרכים ולתקציב שלך. אנחנו לא רק מוצאים נכס - אנחנו מוודאים שתרכוש נכון, במחיר נכון, עם מינימום סיכון."
              badge="המסלול האישי"
              onConsult={openConsult}
            />

            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-6">התהליך שלנו - צעד אחרי צעד</h2>
                  <div className="h-1.5 w-32 mx-auto rounded-full grad-bar" />
                </div>

                <Timeline
                  steps={[
                    { title: 'אפיון אישי וניסוח תכנית עסקית', desc: 'מנתחים יחד את הצרכים, התקציב והיעדים כדי לבנות תכנית מותאמת אישית לרכישה חכמה.', icon: <Target size={32} />, visual: <MeetingVisual />, image: '/assets/personal-service.webp', imageAspect: 'aspect-[9/16] !w-[56.25%] mx-auto' },
                    { title: 'חקר שוק', desc: 'מבצעים ניתוח אזורים, מחירים והשוואות כדי לזהות את ההזדמנויות המושלמות עבורכם.', icon: <Search size={32} />, visual: <ResearchVisual />, image: '/assets/market-research.webp', imageAspect: 'aspect-[9/16] !w-[56.25%] mx-auto' },
                    { title: 'הצגת עסקה', desc: 'מציגים רק את הנכסים הרלוונטיים, עם נתונים ברורים ומדויקים ותמונה מלאה.', icon: <Building size={32} />, visual: <PresentationVisual />, image: '/assets/deal-presentation.webp', imageAspect: 'aspect-[11/16] !w-[68%] mx-auto' },
                    { title: 'משא ומתן', desc: 'מנהלים עבורכם מו"מ מקצועי להשגת מחיר ותנאים מיטביים בעסקה.', icon: <Handshake size={32} />, visual: <NegotiationVisual />, image: '/assets/negotiation.webp' },
                    { title: 'מעורבות אנשי מקצוע ובדיקות חיוניות', desc: 'מכניסים לעבודה את כל אנשי המקצוע הרלוונטים בשביל לוודא שהנכס תקין בצורה מלאה.', icon: <ShieldCheck size={32} />, visual: <ProsVisual />, image: '/assets/אנשי מקצוע.webp', imageAspect: 'aspect-[7/10] !w-[70%] mx-auto' },
                    { title: 'הסכם מכר ורכישת הדירה', desc: 'מלווים אתכם בהסדרת ההיבטים המשפטיים והפיננסיים עד חתימה על הסכם המכר.', icon: <Key size={32} />, visual: <ContractVisual />, image: '/assets/purchase-agreement.webp', imageAspect: 'aspect-[11/16] !w-[68%] mx-auto' }
                  ]}
                />
              </div>
            </section>

            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl text-right">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-16 text-center">מה עוד מקבלים בליווי?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { icon: <Search size={32} />, title: 'ניתוח שוק מעמיק', desc: 'בחינת מגמות, מחירי עסקאות ופוטנציאל עליית ערך לפי אזור.' },
                    { icon: <Target size={32} />, title: 'חיפוש אקטיבי בשטח', desc: 'לא מחכים שנכסים יגיעו - יוצאים לאתר הזדמנויות לפני כולם.' },
                    { icon: <Handshake size={32} />, title: 'מו"מ מקצועי בשמך', desc: 'ניהול משא ומתן מול מוכרים ויזמים להשגת המחיר ותנאים הטובים ביותר.' },
                    { icon: <Briefcase size={32} />, title: 'ליווי פיננסי ומשפטי', desc: 'תיאום וליווי מול עו"ד, יועץ משכנתא ושמאי - הכל תחת קורת גג אחת.' },
                    { icon: <Shield size={32} />, title: 'שקיפות מלאה', desc: 'כל נכס שנבדק מגיע עם דו"ח: מה מצאנו, למה כן/לא, ומה ההמלצה.' },
                    { icon: <Gem size={32} />, title: 'מיקוד ברווח מיום הקנייה', desc: 'מחפשים עסקאות עם פוטנציאל רווח כבר ביום הרכישה - לא "קנייה ממוצעת".' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-8 md:p-10 glass glass-hover rounded-[2rem] text-right">
                      <div className="w-16 h-16 rounded-2xl icon-tile mb-6">{item.icon}</div>
                      <h4 className="text-xl font-black text-white mb-2">{item.title}</h4>
                      <p className="text-white/60 font-medium">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="py-16 md:py-24 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[140px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[160px] rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />
              <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center mb-16">
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="pill mb-6"
                  >
                    הצלחות שמדברות בעד עצמן
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-6"
                  >
                    סיפורי הצלחה
                  </motion.h2>
                  <div className="h-1.5 w-32 mx-auto rounded-full grad-bar" />
                </div>
                <SuccessStories category="ליווי אישי" />
              </div>
            </section>

            <OtherPaths current="personal" navigateTo={navigateTo} />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      case 'group':
        return (
          <motion.div key="group" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SubPageHero
              title="קבוצות רוכשים בלעדיות"
              subtitle="הכוח שלכם נמצא ביחד. קונים בהנחות משמעותיות ממחירי השוק."
              badge="כוח הקבוצה"
              onConsult={openConsult}
            />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl text-right">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white text-center mb-16">תהליך קבוצת הרוכשים</h2>
                <Timeline
                  steps={[
                    { title: 'גיבוש הקבוצה', desc: 'איחוד משקיעים עם הון עצמי דומה ויעדים משותפים.', icon: <Users size={32} />, visual: <GroupFormationVisual />, image: '/assets/group-formation.webp' },
                    { title: 'איתור פרויקט פרי-סייל', desc: 'מציאת יזם המעוניין למכור כמות יחידות בהנחה.', icon: <Search size={32} />, visual: <PresaleVisual />, image: '/assets/presale.webp' },
                    { title: 'מינוף כוח הקנייה', desc: 'ניהול מו״מ קבוצתי להשגת מחיר חסר תקדים.', icon: <Briefcase size={32} />, visual: <BuyingPowerVisual />, image: '/assets/buying-power.webp' },
                    { title: 'ליווי מלא עד קבלת מפתח', desc: 'פיקוח ובקרה לאורך כל חיי הפרויקט.', icon: <Building size={32} />, visual: <HandoverVisual />, image: '/assets/key-handover.webp' }
                  ]}
                  priceLabel="דברו איתנו"
                  onCta={openConsult}
                />
              </div>
            </section>
            <OtherPaths current="group" navigateTo={navigateTo} />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      case 'value':
        return (
          <motion.div key="value" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SubPageHero
              title="מרכז הידע והערך"
              subtitle="אנחנו מאמינים בשקיפות ושיתוף ידע. כאן תמצאו את הכלים להפוך למשקיעים טובים יותר."
              badge="ערך מוסף"
              onConsult={openConsult}
            />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl text-right">
                <div className="text-center mb-16">
                  <span className="pill mb-6">מדריכים להורדה חינמית</span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-6">תוכן מקצועי שיעזור לכם להשקיע חכם יותר</h2>
                  <div className="h-1.5 w-32 mx-auto rounded-full grad-bar" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      icon: <Building size={32} />,
                      title: 'איפה הכסף שלכם יעבוד חזק יותר?',
                      desc: 'השוואת אסטרטגיות השקעה: דירה מקבלן (פריסייל) מול דירה יד שנייה. יתרונות, חסרונות, וטבלת השוואה.',
                      pages: 7,
                      slug: 'pre-sale-vs-resale',
                    },
                    {
                      icon: <Key size={32} />,
                      title: 'איך לקבל החלטות כלכליות משמעותיות',
                      desc: '6 שלבים מבוססי מספרים לקבלת החלטה כלכלית גדולה - לא תחושת בטן. עם דוגמה של מעבר דירה.',
                      pages: 6,
                      slug: 'financial-decisions',
                    },
                    {
                      icon: <ShieldCheck size={32} />,
                      title: 'מה אסור לעשות לפני שלוקחים משכנתא',
                      desc: '6 מוקשים שיכולים לפוצץ את העסקה ברגע האחרון - ואיך להימנע מהם. מדריך פרקטי בעברית פשוטה.',
                      pages: 7,
                      slug: 'mortgage-mistakes',
                    },
                    {
                      icon: <FileText size={32} />,
                      title: 'הסעיפים שמגנים עליך כשמשכירים לטווח ארוך',
                      desc: 'כל הסעיפים שצריכים להיות בחוזה שכירות לטווח ארוך - בלי טעויות שיעלו לך אלפי שקלים.',
                      pages: 5,
                      slug: 'long-term-rental',
                    },
                    {
                      icon: <Target size={32} />,
                      title: 'איך לנצח במלחמה על הדירה',
                      desc: '6 כללי ברזל לשוכר בשוק תחרותי. מה להכין לפני הביקור, איך להתנהג בו, ומתי להחליט - כדי לסגור דירה לפני כולם.',
                      pages: 6,
                      slug: 'rent-war',
                    },
                    {
                      icon: <BookOpen size={32} />,
                      title: '10 הספרים שכל משקיע חייב לקרוא',
                      desc: 'רשימת קריאה מובחרת בנושאי התפתחות פיננסית, חשיבה אישית ונדל"ן - מ"אבא עשיר אבא עני" ועד The Millionaire Fastlane.',
                      pages: 11,
                      slug: 'book-list',
                    },
                    {
                      icon: <Gem size={32} />,
                      title: 'איך לזהות עסקת יד 1 מצוינת',
                      desc: '5 הסימנים שמפרידים דירה רגילה מקבלן מעסקה שמייצרת רווח כבר ביום החתימה - מהיזם ועד המיקום והליווי הבנקאי.',
                      pages: 6,
                      slug: 'yad1-deal-signs',
                    },
                    {
                      icon: <Search size={32} />,
                      title: 'איך לזהות עסקת יד 2 מצוינת',
                      desc: '5 הסימנים לעסקת יד שנייה מתחת למחיר השוק עם פוטנציאל השבחה אמיתי - ואיך לבדוק אותם בעצמכם לפני שחותמים.',
                      pages: 6,
                      slug: 'yad2-deal-signs',
                    },
                    {
                      icon: <Handshake size={32} />,
                      title: '4 השאלות שכל זוג חייב לענות עליהן לפני שמדברים על כסף',
                      desc: 'מדריך קצר לזוגות שמסתדרים מצוין אבל תמיד מתחמקים מלדבר על כסף. אילו שאלות לשאול ואיך לגרום לשיח מקדם בין בני הזוג.',
                      pages: 7,
                      slug: 'couple-finance',
                    },
                  ].map((g, idx) => (
                    <motion.a
                      key={idx}
                      href={`/guides/${g.slug}/`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="group relative block glass glass-hover rounded-[2rem] p-8 md:p-10 overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:bg-gold/10 transition-colors duration-500 pointer-events-none" />
                      <div className="relative">
                        <div className="flex justify-end mb-6">
                          <div className="w-16 h-16 rounded-2xl icon-tile group-hover:scale-110 transition-transform duration-500">
                            {g.icon}
                          </div>
                        </div>
                        <h3 className="text-2xl font-black text-white mb-4 leading-tight">{g.title}</h3>
                        <p className="text-white/60 font-medium leading-relaxed mb-8 min-h-[6rem]">{g.desc}</p>
                        <div className="flex items-center justify-between pt-6 border-t border-white/10">
                          <span className="text-sm text-white/40 font-medium">{g.pages} עמודים · PDF</span>
                          <span className="inline-flex items-center gap-2 text-gold font-black group-hover:gap-3 transition-all">
                            לקבלה במייל
                          </span>
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                <div className="mt-12 text-center">
                  <p className="text-white/50 font-medium text-sm">משאירים אימייל - המדריך נשלח אליכם תוך דקה. בחינם, אפשר להסיר את ההרשמה בכל עת.</p>
                </div>
              </div>
            </section>
            <FAQ />
            <OtherPaths current="value" navigateTo={navigateTo} />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      case 'about':
        return (
          <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SubPageHero
              title="מי אנחנו - צמד ברזל"
              subtitle="הערכים הצבאיים שלנו הם המצפן שמוביל אותנו בכל עסקה ועסקה."
              badge="הסיפור שלנו"
              onConsult={openConsult}
            />

            {/* Our Story Section */}
            <section className="py-16 md:py-24 relative overflow-hidden">
              <div className="container mx-auto px-6 max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-20 items-center text-right">
                  <div className="order-2 lg:order-1 relative">
                    <div className="absolute -right-8 -top-8 w-24 h-24 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 border-r-8 border-aqua pr-6 relative z-10">הסיפור שלנו</h2>
                    <div className="space-y-6 text-lg md:text-xl text-white/80 leading-relaxed font-medium">
                      <p>
                        עמית ונעם, קצינים במילואים, הקימו את ״צמד ברזל״ מתוך הבנה ששוק הנדל״ן הישראלי צמא לאמינות, שקיפות ומקצועיות ללא פשרות.
                      </p>
                      <p>
                        לאחר שנים של פיקוד והובלת מערכות מורכבות, החלטנו לקחת את הערכים שעליהם גדלנו - דייקנות, אחריות, תכנון מקדים וחתירה למגע - וליישם אותם בעולם הנדל״ן. אנחנו מאמינים שקניית דירה היא לא רק עסקה כלכלית, אלא החלטה של פעם בחיים שדורשת שותפים לדרך שאפשר לסמוך עליהם בעיניים עצומות.
                      </p>
                      <p>
                        ״צמד ברזל״ נולד מתוך רצון לשנות את כללי המשחק. לתת ללקוחות שלנו את השקט הנפשי והביטחון שהם נמצאים בידיים הטובות ביותר, בדיוק כמו בשדה הקרב.
                      </p>
                    </div>
                  </div>
                  <div className="order-1 lg:order-2 relative">
                    <div className="relative h-[580px] md:h-[680px]">
                      <div className="absolute top-0 right-0 w-[432px] md:w-[504px] aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/50 border border-aqua/30 rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                        <img src="/assets/about1.webp" loading="lazy" alt="צמד ברזל" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute bottom-0 left-0 w-[432px] md:w-[504px] aspect-[5/3] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/50 border border-aqua/30 rotate-[5deg] hover:rotate-0 transition-transform duration-500">
                        <img src="/assets/about2.webp" loading="lazy" alt="צמד ברזל" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/20 rounded-full blur-3xl -z-10 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Core Values Section */}
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl text-right">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-6">ערכי הליבה שלנו</h2>
                  <div className="h-1.5 w-32 mx-auto rounded-full grad-bar" />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { title: 'אמינות ללא פשרות', icon: <ShieldCheck size={40} />, desc: 'הבסיס לכל מערכת יחסים שלנו. אנחנו אומרים את האמת נטו, גם כשהיא פחות נוחה כי רק כך בונים אמון ארוך טווח.' },
                    { title: 'שקיפות מלאה', icon: <Search size={40} />, desc: 'אתם חשופים לכל הנתונים, המספרים והמשמעויות. אצלנו אין אותיות קטנות ואין הפתעות של הרגע האחרון.' },
                    { title: 'מקצוענות בשטח', icon: <Target size={40} />, desc: 'יורדים לפרטים הקטנים ביותר, מנתחים עסקאות לעומק רב ומביאים תוצאות מוכחות עם 0 מקום לטעויות.' }
                  ].map((val, idx) => (
                    <div key={idx} className="glass glass-hover p-8 md:p-10 rounded-[2rem]">
                      <div className="w-20 h-20 rounded-2xl icon-tile mb-8">
                        {val.icon}
                      </div>
                      <h3 className="text-2xl font-black text-white mb-4">{val.title}</h3>
                      <p className="text-lg text-white/70 leading-relaxed font-medium">{val.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <Team />

            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      case 'contact-page':
        return (
          <motion.div key="contact-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SubPageHero
              title="צרו קשר"
              subtitle="אנחנו כאן כדי לענות על כל שאלה ולתאם שיחת ייעוץ אישית."
              badge="נהיה בקשר"
            />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      case 'privacy':
        return (
          <motion.div key="privacy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <PrivacyPolicy onNavigate={navigateTo} />
          </motion.div>
        );

      case 'terms':
        return (
          <motion.div key="terms" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TermsOfUse onNavigate={navigateTo} />
          </motion.div>
        );

      case 'accessibility':
        return (
          <motion.div key="accessibility" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AccessibilityStatement onNavigate={navigateTo} />
          </motion.div>
        );

      case 'home':
        return (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Hero navigateTo={navigateTo} onConsult={openConsult} />
            <MissionVision />
            <Services navigateTo={navigateTo} />
            <Stats />
            <Team />
            <MilitaryLectures />
            <Testimonials />
            <FAQ />
            <IsraeliMap />
            <section className="py-16 md:py-24 relative">
              <div className="container mx-auto px-6 max-w-6xl">
                <ContactForm />
              </div>
            </section>
          </motion.div>
        );

      default:
        return (
          <motion.div key="404" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
              <div className="text-9xl font-black text-white/10 mb-4">404</div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">הדף לא נמצא</h1>
              <p className="text-white/60 text-xl mb-10">נראה שהכתובת שהזנת אינה קיימת. בואו נחזיר לבית.</p>
              <button
                onClick={() => navigateTo('home')}
                className="bg-gold text-navy px-10 py-4 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-xl shadow-gold/20 flex items-center gap-3"
              >
                <ArrowLeft size={24} />
                חזרה לבית
              </button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative antialiased selection:bg-aqua selection:text-ink">
      <BuildingBackdrop />
      <ScrollProgress />
      <Navbar onNavigate={navigateTo} onConsult={openConsult} currentPage={currentPage} />

      <main className="relative z-10">
        <Suspense fallback={<div className="min-h-screen" />}>
          <AnimatePresence mode="wait">
            {renderPage()}
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer onNavigate={navigateTo} />
      <WhatsAppButton />
      <MobileCtaBar onConsult={openConsult} />
      <Suspense fallback={null}>
        <ConsultModal open={consultOpen} onClose={closeConsult} />
      </Suspense>
      <AccessibilityWidget />
      <CookieConsent onNavigate={navigateTo} />
      <Analytics />
      <SpeedInsights />
    </div>
    </MotionConfig>
  );
};

export default App;
