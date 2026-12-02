import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  BOUTIQUE_IMAGES,
  STORE_INFO,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/boutiqueData';
import { WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';

interface PromoScrollModalProps {
  disabled?: boolean;
}

const PROMO_DATA = {
  eyebrow: 'APROVEITE',
  heading: 'Oferta Exclusiva',
  bannerTitle: 'CONJUNTO ALFAIATARIA',
  bannerSubtitle: 'Edição Limitada • Contagem/MG',
  tagline: 'Elegância atemporal com caimento perfeito!',
  originalPrice: 219.9,
  promoPrice: 159.9,
  installments: 6,
  initialSeconds: 4 * 86400 + 11 * 3600 + 31 * 60 + 20,
};

export const PromoScrollModal: React.FC<PromoScrollModalProps> = ({
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(PROMO_DATA.initialSeconds);
  const hasTriggeredRef = useRef(false);

  // Open automatically once when user scrolls down the page
  useEffect(() => {
    const handleScroll = () => {
      if (hasTriggeredRef.current || disabled) return;
      if (window.scrollY >= 360) {
        hasTriggeredRef.current = true;
        setIsOpen(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [disabled]);

  // Live countdown ticker
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) =>
        prev > 0 ? prev - 1 : PROMO_DATA.initialSeconds
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Lock body scroll and listen for Escape when open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');

  const whatsappOfferLink = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Vi a Oferta Exclusiva do Conjunto Alfaiataria de ${formatBRL(
      PROMO_DATA.originalPrice
    )} por ${formatBRL(PROMO_DATA.promoPrice)} e quero garantir a minha peça!`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[3px] px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-[392px] max-h-[92vh] overflow-y-auto no-scrollbar rounded-[26px] bg-white shadow-[0_24px_64px_rgba(0,0,0,0.5)] border border-[#3B3028]/30 animate-[fadeInScale_220ms_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Premium Dark Header */}
        <div className="relative bg-gradient-to-b from-[#1A1512] to-[#261F1B] px-6 pt-5 pb-4 text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D8C1A5]">
            {PROMO_DATA.eyebrow}
          </p>
          <h2
            id="promo-modal-title"
            className="mt-0.5 font-serif text-[24px] font-bold leading-tight text-white"
          >
            {PROMO_DATA.heading}
          </h2>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar oferta"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white text-[#241E1B] shadow-md flex items-center justify-center ring-2 ring-[#C5AC8E]/70 hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Full-bleed Editorial Promo Banner */}
        <div className="relative h-[168px] w-full bg-[#241E1B] overflow-hidden">
          <SafeImage
            src={BOUTIQUE_IMAGES.tailoredSet}
            alt="Conjunto Alfaiataria em promoção na F.Concept Boutique"
            fallbackLabel="F.Concept Boutique"
            className="w-full h-full object-cover object-[center_22%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A1512]/90 via-[#1A1512]/55 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-5 text-left max-w-[70%]">
            <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-[#C5AC8E]/25 border border-[#D8C1A5]/45 text-[#F4E6D4] text-[10px] font-bold tracking-[0.14em] uppercase mb-1.5">
              27% OFF HOJE
            </span>
            <p className="font-serif text-[20px] font-bold leading-[1.15] text-white drop-shadow-xs">
              {PROMO_DATA.bannerTitle}
            </p>
            <p className="mt-1 text-[11.5px] text-white/85 font-medium">
              {PROMO_DATA.bannerSubtitle}
            </p>
          </div>
        </div>

        {/* Crisp White Offer Body */}
        <div className="px-6 pt-5 pb-6 text-center bg-white">
          <p className="font-serif text-[44px] font-bold leading-none tracking-[-0.02em] text-[#241E1B] tabular-nums">
            {formatBRL(PROMO_DATA.promoPrice)}
          </p>

          <p className="mt-2 font-serif text-[16px] text-[#5C534E]">
            {PROMO_DATA.tagline}
          </p>

          {/* 4 Dark Premium Countdown Boxes */}
          <div
            className="mt-4 grid grid-cols-4 gap-2 max-w-[292px] mx-auto"
            aria-label="Tempo restante da promoção"
          >
            {[
              { value: String(days), label: 'dias' },
              { value: pad2(hours), label: 'horas' },
              { value: pad2(minutes), label: 'min' },
              { value: pad2(seconds), label: 'seg' },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-[12px] bg-[#1D1815] border border-[#3B3028] py-2.5 px-1 text-center shadow-[0_4px_12px_rgba(29,24,21,0.18)]"
              >
                <span className="block font-serif text-[21px] font-bold leading-none text-white tabular-nums">
                  {unit.value}
                </span>
                <span className="block mt-1 text-[11px] font-medium text-[#D6C3AC]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Original Price + Promo Price Anchor */}
          <div className="mt-4">
            <p className="text-[15px] text-[#8E847D] line-through tabular-nums">
              {formatBRL(PROMO_DATA.originalPrice)}
            </p>
            <p className="font-serif text-[26px] font-bold leading-tight text-[#241E1B] tabular-nums">
              {formatBRL(PROMO_DATA.promoPrice)}
            </p>
            <p className="text-[12px] text-[#746B65] mt-0.5 tabular-nums">
              ou {PROMO_DATA.installments}x de{' '}
              <strong className="font-semibold text-[#8B6F4E]">
                {formatBRL(PROMO_DATA.promoPrice / PROMO_DATA.installments)}
              </strong>{' '}
              no cartão
            </p>
          </div>

          {/* Primary WhatsApp Pill CTA */}
          <a
            href={whatsappOfferLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-5 w-full min-h-[50px] px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5C] text-white text-[15.5px] font-bold inline-flex items-center justify-center gap-2.5 shadow-[0_10px_24px_rgba(37,211,102,0.34)] active:scale-[0.985] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
            <span>Aproveitar Oferta no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="mt-3.5 inline-block px-3 py-1 text-[13.5px] font-medium text-[#746B65] underline underline-offset-4 decoration-[#B8ACA3] hover:text-[#241E1B] transition-colors"
          >
            Agora não
          </button>
        </div>
      </div>
    </div>
  );
};
