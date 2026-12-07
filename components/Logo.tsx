import React from 'react';

/**
 * Logo for "צמד ברזל" (2026 brand).
 * variant "full": mark + name + tagline, as supplied. variant "mark": the building mark only.
 * White artwork, for the site's dark background. Size it by height through className.
 */
interface LogoProps {
  className?: string;
  variant?: 'full' | 'mark';
}

const Logo: React.FC<LogoProps> = ({ className = 'h-12', variant = 'full' }) => {
  return (
    <img
      src={variant === 'mark' ? '/assets/logo-2026-mark-white.png' : '/assets/logo-2026-white.png'}
      alt="צמד ברזל - בונים ביטחון כלכלי"
      className={`${className} w-auto object-contain`}
    />
  );
};

export default Logo;
