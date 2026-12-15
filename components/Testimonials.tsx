
import React from 'react';
import CircularGallery from './CircularGallery';
import { MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';

// Client messages with photos from signings mixed in between them
const TESTIMONIAL_IMAGES = [
  { image: '/assets/testimonial-1.webp' },
  { image: '/assets/testimonial-photo-1.webp' },
  { image: '/assets/testimonial-2.webp' },
  { image: '/assets/testimonial-3.webp' },
  { image: '/assets/testimonial-photo-2.webp' },
  { image: '/assets/testimonial-4.webp' },
  { image: '/assets/testimonial-5.webp' },
  { image: '/assets/testimonial-photo-3.webp' },
  { image: '/assets/testimonial-6.webp' },
  { image: '/assets/testimonial-7.webp' },
  { image: '/assets/testimonial-photo-4.webp' },
  { image: '/assets/testimonial-8.webp' },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="מה הלקוחות אומרים"
          icon={<MessageCircle size={14} />}
          title="המלצות"
          highlight="מלקוחות"
          subtitle="לקוחות שקיבלו שקט נפשי והחלטות נכונות"
        />
      </div>

      <div style={{ height: '600px' }}>
        <CircularGallery
          items={TESTIMONIAL_IMAGES}
          bend={3}
          borderRadius={0.06}
          scrollSpeed={2}
          scrollEase={0.05}
        />
      </div>
    </section>
  );
};

export default Testimonials;
