import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  MapPin,
  ShoppingBag,
  Star,
} from 'lucide-react';
import {
  BOUTIQUE_IMAGES,
  STORE_INFO,
  buildWhatsAppUrl,
} from '../data/boutiqueData';
import { BoutiqueLogo, PixIcon, WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';
import { PixQrCode } from './PixQrCode';

interface HeroAndActionsProps {
  onNavigateCatalog: () => void;
  onNavigateNovidades: () => void;
}

const MARQUEE_PHRASES = [
  'ENCONTRE LOOKS PERFEITOS',
  'NOVIDADES',
  'MODA ELEGANTE E ATEMPORAL',
  'ENCONTRE LOOKS PERFEITOS',
  'NOVIDADES',
  'MODA ELEGANTE E ATEMPORAL',
];

export const HeroAndActions: React.FC<HeroAndActionsProps> = ({
  onNavigateCatalog,
  onNavigateNovidades,
}) => {
  const [pixOpen, setPixOpen] = useState(true);
  const [pixCopied, setPixCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.pixPayload);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STORE_INFO.pixPayload;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setPixCopied(true);
    window.setTimeout(() => setPixCopied(false), 2600);
  };

  const whatsappHeroLink = buildWhatsAppUrl(
    'Olá! Vim pelo BioSite da F.Concept Boutique e gostaria de atendimento.'
  );

  return (
    <>
      {/* A. Hero Section with Organic Bottom SVG Wave */}
      <section className="relative overflow-hidden bg-[#3B3028] text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={BOUTIQUE_IMAGES.hero}
            alt="Arara editorial com peças femininas em tons terrosos, bolsas e saltos na F.Concept Boutique"
            className="w-full h-full object-cover object-center scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/60"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-12 pb-16">
          <BoutiqueLogo size="lg" className="mb-5" />

          <h1 className="font-serif text-[34px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.01em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] [text-wrap:balance]">
            {STORE_INFO.name}
          </h1>

          <p className="mt-2.5 text-[16px] leading-snug text-white/95 font-normal max-w-[300px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
            {STORE_INFO.tagline}
          </p>

          <p className="mt-5 text-[11px] leading-relaxed tracking-[0.13em] uppercase font-medium text-white/90 max-w-[350px]">
            MODA FEMININA • VESTIDOS • SHORTS • CAMISETAS • CALÇAS • CONJUNTOS •
            BOLSAS • ACESSÓRIOS
          </p>

          <a
            href="#mapa"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2 min-h-[40px] rounded-full bg-black/35 backdrop-blur-md border border-white/35 text-white text-[13.5px] font-medium hover:bg-black/45 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MapPin className="w-4 h-4 text-white/90 shrink-0" />
            <span>{STORE_INFO.city}</span>
          </a>
        </div>

        {/* Organic Wave Divider */}
        <div
          className="relative z-10 -mb-px w-full leading-none pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 460 34"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-[26px] block"
          >
            <path
              d="M0 16C75 34 148 4 230 14C312 24 388 30 460 10V34H0V16Z"
              fill="#F8F4F0"
            />
          </svg>
        </div>
      </section>

      {/* B. Animated Tilted Marquee Strip */}
      <div className="relative overflow-hidden py-3 -mt-1">
        <div className="-rotate-1 scale-[1.04] bg-[#EAE0D5] border-y border-[#E1D5C6] py-2.5 overflow-hidden shadow-[0_2px_10px_rgba(90,70,50,0.04)]">
          <div className="animate-marquee flex items-center whitespace-nowrap">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center">
                {MARQUEE_PHRASES.map((phrase, idx) => (
                  <span
                    key={`${loopIndex}-${idx}`}
                    className="inline-flex items-center text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#2A221E]"
                  >
                    <span className="px-4">{phrase}</span>
                    <span
                      className="text-[#7D664B] text-[11px]"
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* C. Featured WhatsApp Card with Metallic Shimmer */}
      <div className="px-4 pt-3">
        <a
          href={whatsappHeroLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center gap-4 w-full rounded-[22px] p-4 bg-whatsapp-featured text-white shadow-[0_10px_28px_rgba(143,117,86,0.28)] overflow-hidden transition-transform duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F7556]"
        >
          {/* Diagonal metallic shimmer beam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"
          />

          <div className="relative z-10 w-13 h-13 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
            <WhatsAppIcon className="w-7 h-7 text-white" />
          </div>

          <div className="relative z-10 flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11.5px] font-medium text-white mb-1">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] shrink-0" />
              <span>Atendimento rápido</span>
            </div>
            <p className="text-[17px] font-bold leading-tight text-white">
              Chamar no WhatsApp
            </p>
            <p className="text-[13px] text-white/90 mt-0.5 leading-snug">
              Tire dúvidas e peça sua peça
            </p>
          </div>

          <ChevronRight className="relative z-10 w-5 h-5 text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* D. Quick Links Stack + Expandable Pix Accordion */}
      <section className="px-4 pt-3.5 space-y-3" aria-label="Acesso rápido">
        {/* 1. Ver produtos */}
        <button
          type="button"
          onClick={onNavigateCatalog}
          className="w-full flex items-center gap-3.5 p-3.5 bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique text-left transition-all duration-200 hover:border-[#D9CBB9] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
        >
          <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#9E8363] to-[#C4AA88] text-white flex items-center justify-center shrink-0 shadow-xs">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[15.5px] font-semibold text-[#241E1B] leading-tight">
              Ver produtos
            </p>
            <p className="text-[13px] text-[#746B65] mt-0.5 truncate">
              Veja tudo o que temos
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#746B65] shrink-0" />
        </button>

        {/* 2. Novidades da semana */}
        <button
          type="button"
          onClick={onNavigateNovidades}
          className="relative w-full flex items-center gap-3.5 p-3.5 bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique text-left overflow-hidden transition-all duration-200 hover:border-[#D9CBB9] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
        >
          <span className="absolute top-0 right-4 bg-[#E6DACB] text-[#2A221E] text-[10px] font-bold tracking-[0.08em] px-2.5 py-0.5 rounded-b-lg">
            NOVO
          </span>
          <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#9E8363] to-[#C4AA88] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Star className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[15.5px] font-semibold text-[#241E1B] leading-tight">
              Novidades da semana
            </p>
            <p className="text-[13px] text-[#746B65] mt-0.5 truncate">
              Chegou peça nova na loja
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#746B65] shrink-0 mt-2" />
        </button>

        {/* 3. Como chegar? */}
        <a
          href={STORE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-3.5 p-3.5 bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique text-left transition-all duration-200 hover:border-[#D9CBB9] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
        >
          <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#9E8363] to-[#C4AA88] text-white flex items-center justify-center shrink-0 shadow-xs">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[15.5px] font-semibold text-[#241E1B] leading-tight">
              Como chegar?
            </p>
            <p className="text-[13px] text-[#746B65] mt-0.5 truncate">
              Abrir localização no mapa
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#746B65] shrink-0" />
        </a>

        {/* 4. Pagar com Pix (Accordion) */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setPixOpen((prev) => !prev)}
            aria-expanded={pixOpen}
            aria-controls="pix-accordion-panel"
            className="w-full flex items-center gap-3.5 p-3.5 bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique text-left transition-all duration-200 hover:border-[#D9CBB9] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
          >
            <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#9E8363] to-[#C4AA88] text-white flex items-center justify-center shrink-0 shadow-xs">
              <PixIcon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15.5px] font-semibold text-[#241E1B] leading-tight">
                Pagar com Pix
              </p>
              <p className="text-[13px] text-[#746B65] mt-0.5 truncate">
                QR Code e Pix copia e cola
              </p>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#746B65] shrink-0 transition-transform duration-200 ${
                pixOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {pixOpen && (
            <div
              id="pix-accordion-panel"
              className="bg-white rounded-[22px] border border-[#EDE5DC] shadow-boutique px-5 py-6 text-center"
            >
              <PixQrCode payload={STORE_INFO.pixPayload} size={208} />

              <p className="mt-4 text-[14.5px] text-[#241E1B]">
                Recebedor:{' '}
                <strong className="font-semibold">{STORE_INFO.pixReceiver}</strong>
              </p>

              <p className="mt-2 text-[13px] leading-relaxed text-[#746B65] max-w-[330px] mx-auto">
                No banco, escolha{' '}
                <strong className="font-semibold text-[#5C534E]">
                  Pix › Ler QR Code
                </strong>
                . Se estiver no celular, copie o código e use{' '}
                <strong className="font-semibold text-[#5C534E]">
                  Pix copia e cola
                </strong>
                .
              </p>

              <button
                type="button"
                onClick={handleCopyPix}
                className={`mt-5 w-full min-h-[48px] px-5 py-3 rounded-xl font-semibold text-[15px] text-white inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F7556] ${
                  pixCopied
                    ? 'bg-[#2E7D4F] shadow-[0_6px_18px_rgba(46,125,79,0.28)]'
                    : 'bg-taupe-metallic shadow-[0_6px_18px_rgba(143,117,86,0.25)] hover:brightness-[1.03]'
                }`}
              >
                {pixCopied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Código Pix copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Copiar código Pix</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
