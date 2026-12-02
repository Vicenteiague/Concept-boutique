import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BoutiqueLogo: React.FC<BrandLogoProps> = ({
  size = 'lg',
  className = '',
}) => {
  const dimensions =
    size === 'lg'
      ? 'w-24 h-24'
      : size === 'md'
        ? 'w-20 h-20'
        : 'w-11 h-11';

  const branchSize =
    size === 'lg' ? 'w-7 h-7' : size === 'md' ? 'w-6 h-6' : 'w-3.5 h-3.5';

  const titleText =
    size === 'lg'
      ? 'text-[10.5px] tracking-[0.12em]'
      : size === 'md'
        ? 'text-[9px] tracking-[0.11em]'
        : 'text-[5.5px] tracking-[0.06em]';

  const subText =
    size === 'lg'
      ? 'text-[5.5px] tracking-[0.26em]'
      : size === 'md'
        ? 'text-[4.8px] tracking-[0.22em]'
        : 'text-[3.5px] tracking-[0.16em]';

  return (
    <div
      className={`${dimensions} rounded-full bg-white shadow-[0_8px_24px_rgba(36,30,27,0.16)] flex flex-col items-center justify-center select-none border border-[#F3EDE6] ${className}`}
      aria-label="Logotipo F.Concept Boutique"
    >
      {/* Minimalist golden-taupe botanical branch */}
      <svg
        viewBox="0 0 40 32"
        fill="none"
        className={`${branchSize} mb-0.5`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="leafGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8F7556" />
            <stop offset="50%" stopColor="#C5AC8E" />
            <stop offset="100%" stopColor="#9A7E5D" />
          </linearGradient>
        </defs>
        <path
          d="M20 29V9"
          stroke="url(#leafGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M20 4C22 7.5 22 11.5 20 14.5C18 11.5 18 7.5 20 4Z"
          fill="url(#leafGold)"
        />
        <path
          d="M20 18.5C16.2 17.5 13 14.5 11.5 10.5C15.5 11.2 18.7 14 20 18.5Z"
          fill="url(#leafGold)"
        />
        <path
          d="M20 18.5C23.8 17.5 27 14.5 28.5 10.5C24.5 11.2 21.3 14 20 18.5Z"
          fill="url(#leafGold)"
        />
        <path
          d="M20 24C15.5 23.2 12 20.8 10 17.2C14.2 17.6 18 20.1 20 24Z"
          fill="url(#leafGold)"
          opacity="0.88"
        />
        <path
          d="M20 24C24.5 23.2 28 20.8 30 17.2C25.8 17.6 22 20.1 20 24Z"
          fill="url(#leafGold)"
          opacity="0.88"
        />
      </svg>
      <span
        className={`font-serif font-medium text-[#8F7556] leading-none ${titleText}`}
      >
        F. CONCEPT
      </span>
      <span
        className={`font-sans font-semibold text-[#A68B6B] leading-none mt-1 ${subText}`}
      >
        BOUTIQUE
      </span>
    </div>
  );
};

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 3.2C8.944 3.2 3.2 8.94 3.2 16c0 2.256.588 4.458 1.706 6.398L3.1 29l6.784-1.778A12.74 12.74 0 0 0 16.004 28.8C23.06 28.8 28.8 23.06 28.8 16S23.06 3.2 16.004 3.2Zm0 23.434a10.6 10.6 0 0 1-5.41-1.482l-.388-.23-4.026 1.056 1.074-3.924-.254-.402A10.59 10.59 0 0 1 5.366 16c0-5.864 4.772-10.634 10.638-10.634 2.842 0 5.512 1.108 7.52 3.116A10.568 10.568 0 0 1 26.638 16c0 5.866-4.772 10.634-10.634 10.634Zm5.834-7.968c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.952-.848-1.594-1.896-1.78-2.216-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.736-.988-2.376-.26-.624-.524-.54-.72-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.148 3.096 1.308 3.31c.16.214 2.258 3.448 5.47 4.834.764.33 1.36.528 1.824.676.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.162-1.522.266-.746.266-1.388.186-1.522-.08-.132-.294-.212-.614-.372Z" />
  </svg>
);

export const PixIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.8 21.2 12 12 21.2 2.8 12 12 2.8Z" />
    <path d="M8.4 8.4 15.6 15.6" />
    <path d="M15.6 8.4 8.4 15.6" />
  </svg>
);

export const InstagramGlyph: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const SectionHeading: React.FC<{
  title: string;
  subtitle?: string;
  id?: string;
}> = ({ title, subtitle, id }) => (
  <div id={id} className="scroll-mt-6">
    <h2 className="font-serif text-[25px] leading-tight font-bold text-[#241E1B] tracking-[-0.01em]">
      {title}
    </h2>
    <div
      className="w-11 h-1 rounded-full bg-gradient-to-r from-[#9E8363] to-[#CBB497] mt-2 mb-3"
      aria-hidden="true"
    />
    {subtitle && (
      <p className="text-[14.5px] leading-relaxed text-[#746B65]">{subtitle}</p>
    )}
  </div>
);
