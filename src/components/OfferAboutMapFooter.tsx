import React, { useEffect, useState } from 'react';
import {
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  Phone,
  Play,
  Star,
  Wallet,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  CatalogCategory,
  FAQ_ITEMS,
  Product,
  SPECIAL_OFFER,
  STORE_INFO,
  STORE_TAGS,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/boutiqueData';
import {
  BoutiqueLogo,
  InstagramGlyph,
  PixIcon,
  SectionHeading,
} from './BrandMark';
import { SafeImage } from './SafeImage';

interface OfferAboutMapFooterProps {
  onSelectCategoryTag: (category: CatalogCategory) => void;
  onAddOfferToCart: (product: Product) => void;
}

const INITIAL_OFFER_SECONDS =
  4 * 86400 + 11 * 3600 + 53 * 60 + 25;

export const OfferAboutMapFooter: React.FC<OfferAboutMapFooterProps> = ({
  onSelectCategoryTag,
  onAddOfferToCart,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_OFFER_SECONDS);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [offerAddedFeedback, setOfferAddedFeedback] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_OFFER_SECONDS));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad2 = (n: number) => String(n).padStart(2, '0');

  const handleClaimOffer = () => {
    const product = CATALOG_PRODUCTS.find(
      (item) => item.id === SPECIAL_OFFER.productId
    );
    if (product) {
      onAddOfferToCart(product);
      setOfferAddedFeedback(true);
      window.setTimeout(() => setOfferAddedFeedback(false), 2200);
    }
  };

  return (
    <>
      {/* G. Oferta Especial Card */}
      <section className="px-4 pt-10" aria-label="Oferta especial">
        <div className="bg-white rounded-[26px] border border-[#EDE5DC] shadow-boutique overflow-hidden">
          {/* Top Framed Product Photography */}
          <div className="relative h-[300px] w-full overflow-hidden bg-[#D7CFC5] flex items-center justify-center">
            <SafeImage
              src={SPECIAL_OFFER.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-70"
            />
            <div className="relative z-10 h-full w-[72%] overflow-hidden shadow-lg">
              <SafeImage
                src={SPECIAL_OFFER.image}
                alt={SPECIAL_OFFER.productName}
                fallbackLabel={SPECIAL_OFFER.productName}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="px-5 pt-6 pb-6 text-center">
            <span className="inline-block px-4 py-1 rounded-full bg-[#EAE0D3] text-[#4A3B31] text-[12px] font-semibold tracking-[0.08em] uppercase">
              {SPECIAL_OFFER.badge}
            </span>

            <h2 className="mt-3 font-serif text-[25px] font-bold tracking-[0.02em] text-[#241E1B]">
              {SPECIAL_OFFER.title}
            </h2>

            <div
              className="w-11 h-1 rounded-full bg-gradient-to-r from-[#DFCBB3] to-[#C5AC8E] mx-auto mt-2 mb-3"
              aria-hidden="true"
            />

            <p className="text-[15.5px] text-[#746B65]">
              {SPECIAL_OFFER.subtitle} 😍
            </p>

            <p className="mt-2.5 text-[14.5px] font-medium text-[#746B65]">
              {SPECIAL_OFFER.productName}
            </p>

            <p className="mt-1 font-serif text-[30px] font-bold text-[#8B6F4E] tabular-nums leading-tight">
              {formatBRL(SPECIAL_OFFER.price)}
            </p>

            {/* Live Countdown Grid */}
            <div
              className="mt-5 grid grid-cols-4 gap-2.5 max-w-[310px] mx-auto"
              aria-label="Tempo restante da oferta"
            >
              {[
                { value: String(days), label: 'dias' },
                { value: pad2(hours), label: 'horas' },
                { value: pad2(minutes), label: 'min' },
                { value: pad2(seconds), label: 'seg' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-[#F6F1EB] border border-[#EAE0D5] rounded-2xl py-2.5 px-1.5 text-center"
                >
                  <span className="block text-[20px] font-bold text-[#241E1B] leading-none tabular-nums">
                    {unit.value}
                  </span>
                  <span className="block mt-1 text-[11.5px] text-[#746B65]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleClaimOffer}
                className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#EAE0D3] hover:bg-[#DFD1BF] text-[#241E1B] text-[15.5px] font-semibold transition-colors active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
              >
                {offerAddedFeedback
                  ? '✓ Adicionado à sua sacola!'
                  : SPECIAL_OFFER.ctaLabel}
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Olá! Quero garantir a Oferta Especial: ${SPECIAL_OFFER.productName} por ${formatBRL(SPECIAL_OFFER.price)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium text-[#8B6F4E] underline underline-offset-4 hover:text-[#6E563B]"
              >
                Ou reserve direto no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* H. Google Review Card */}
      <section className="px-4 pt-6" aria-label="Avaliação no Google">
        <div className="bg-white rounded-[24px] border border-[#EDE5DC] shadow-boutique px-6 py-7 text-center">
          <div
            className="flex items-center justify-center gap-1.5 mb-3"
            aria-label="5 de 5 estrelas"
          >
            {[0, 1, 2, 3, 4].map((idx) => (
              <Star
                key={idx}
                className="w-6 h-6 fill-[#F5B400] text-[#F5B400]"
              />
            ))}
          </div>

          <h2 className="font-serif text-[22px] font-bold text-[#241E1B]">
            Gostou do atendimento?
          </h2>

          <p className="mt-2 text-[14.5px] leading-relaxed text-[#746B65] max-w-[300px] mx-auto">
            Sua avaliação no Google ajuda outras pessoas a nos encontrar.
          </p>

          <a
            href={STORE_INFO.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-xl bg-white border-[1.5px] border-[#9E8363] text-[#8B6F4E] text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#FAF6F0] active:scale-[0.985] transition-all"
          >
            <Star className="w-4.5 h-4.5" />
            <span>Avaliar no Google</span>
          </a>
        </div>
      </section>

      {/* I. Sobre F.Concept Boutique */}
      <section className="px-4 pt-10" id="sobre">
        <SectionHeading title="Sobre F.Concept Boutique" />

        <p className="mt-2 text-[15px] leading-[1.7] text-[#665E58]">
          A F.Concept Boutique é uma loja de roupas localizada na Avenida Madri,
          61, no bairro Santa Cruz Industrial, em Contagem, MG. Um espaço para
          quem busca peças que valorizam o estilo, a beleza e a personalidade em
          cada escolha. Aqui você encontra uma seleção de vestidos, camisetas,
          bolsas, acessórios, semijoias, conjuntos, macacões e macaquinhos para
          diferentes ocasiões e estilos. Nossa proposta é oferecer opções que
          vão além de vestir: queremos ajudar você a revelar sua essência e
          expressar sua personalidade por meio da moda. Para facilitar suas
          compras, aceitamos Pix, parcelamos no cartão e oferecemos opções de
          retirada na loja e entrega. Também contamos com atendimento aos
          sábados, para você ter mais praticidade na hora de escolher suas
          peças.
        </p>

        {/* Interactive Boutique Category Keywords */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {STORE_TAGS.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => onSelectCategoryTag(tag.filter)}
              className="px-3.5 py-1.5 rounded-full bg-[#F2ECE5] border border-[#E3D8CB] text-[11.5px] font-medium tracking-[0.06em] uppercase text-[#7C654B] hover:bg-[#EAE0D3] hover:text-[#241E1B] transition-colors"
            >
              {tag.label}
            </button>
          ))}
        </div>
      </section>

      {/* J. Perguntas Frequentes (FAQ Accordion) */}
      <section className="px-4 pt-10" id="faq">
        <SectionHeading title="Perguntas frequentes" />

        <div className="mt-4 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-[#F4EFE9] rounded-[18px] border border-[#E7DDD1] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start gap-3 px-4 py-4 text-left min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A68B6B]"
                >
                  <Play
                    className={`w-3 h-3 mt-1.5 fill-[#241E1B] text-[#241E1B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                  <span className="text-[15.5px] font-medium text-[#241E1B] leading-snug">
                    {item.question}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pl-10 text-[14px] leading-relaxed text-[#665E58]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* K. Onde Estamos (Map + Actions) */}
      <section className="px-4 pt-10" id="mapa">
        <SectionHeading title="Onde estamos" />

        <p className="text-[14.5px] text-[#746B65] mb-3.5">
          {STORE_INFO.addressShort}
        </p>

        <div className="relative rounded-[22px] overflow-hidden border border-[#E5DBD0] shadow-boutique bg-[#ECE5DC] h-[245px]">
          <iframe
            title="Mapa da F.Concept Boutique em Contagem, MG"
            src={STORE_INFO.googleMapsEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-xs text-[#1D5ED6] text-[13px] font-semibold shadow-md hover:bg-white transition-colors"
          >
            <span>Abrir no Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-xl bg-taupe-metallic text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(143,117,86,0.24)] hover:brightness-[1.04] active:scale-[0.985] transition-all"
          >
            <MapPin className="w-4.5 h-4.5" />
            <span>Como chegar</span>
          </a>

          <a
            href={`tel:+${STORE_INFO.phoneRaw}`}
            className="min-h-[48px] px-4 py-3 rounded-xl bg-white border-[1.5px] border-[#9E8363] text-[#8B6F4E] text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#FAF6F0] active:scale-[0.985] transition-all"
          >
            <Phone className="w-4.5 h-4.5" />
            <span>Ligar</span>
          </a>
        </div>
      </section>

      {/* L. Warm Taupe-Gold Editorial Footer Card */}
      <footer className="mt-10 rounded-t-[32px] bg-gradient-to-b from-[#987E5F] via-[#B49A7A] to-[#C4AC8E] text-white px-5 pt-10 pb-24 text-center">
        <div className="flex flex-col items-center">
          <BoutiqueLogo size="md" />

          <h2 className="mt-4 font-serif text-[26px] font-bold tracking-[-0.01em] text-white">
            {STORE_INFO.name}
          </h2>

          <p className="mt-1.5 text-[14.5px] text-white/90 max-w-[260px] leading-snug">
            {STORE_INFO.tagline}.
          </p>
        </div>

        {/* 3 Frosted Info Cards */}
        <div className="mt-7 space-y-3 text-left">
          <a
            href={STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 px-4 py-3.5 rounded-[18px] bg-white/12 border border-white/25 backdrop-blur-xs hover:bg-white/18 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-[14.5px] leading-snug text-white font-medium">
              {STORE_INFO.addressShort}
            </span>
          </a>

          <a
            href={`tel:+${STORE_INFO.phoneRaw}`}
            className="flex items-center gap-3.5 px-4 py-3.5 rounded-[18px] bg-white/12 border border-white/25 backdrop-blur-xs hover:bg-white/18 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <span className="text-[15px] text-white font-medium tabular-nums">
              {STORE_INFO.phoneDisplay}
            </span>
          </a>

          <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-[18px] bg-white/12 border border-white/25 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="text-[14px] leading-snug text-white font-medium">
              {STORE_INFO.hoursSummary}
            </span>
          </div>
        </div>

        {/* Payment Methods Summary */}
        <div className="mt-7 space-y-2.5">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] text-white/95 font-medium">
            <span className="inline-flex items-center gap-1">
              <PixIcon className="w-3.5 h-3.5" />
              Pix
            </span>
            <span aria-hidden="true" className="opacity-60">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5" />
              Crédito
            </span>
            <span aria-hidden="true" className="opacity-60">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5" />
              Débito
            </span>
            <span aria-hidden="true" className="opacity-60">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <Wallet className="w-3.5 h-3.5" />
              Dinheiro
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/30" aria-hidden="true" />
            <span className="text-[11px] tracking-[0.12em] uppercase text-white/95 font-medium">
              PARCELAMOS EM ATÉ <strong className="font-bold">6X</strong> NO
              CARTÃO
            </span>
            <span className="h-px w-8 bg-white/30" aria-hidden="true" />
          </div>
        </div>

        {/* Instagram Glass Pill CTA */}
        <div className="mt-6">
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 min-h-[44px] rounded-full bg-white/14 border border-white/35 text-white text-[14.5px] font-semibold hover:bg-white/22 transition-colors"
          >
            <span className="w-6 h-6 rounded-lg bg-instagram-gradient flex items-center justify-center text-white">
              <InstagramGlyph className="w-3.5 h-3.5" />
            </span>
            <span>Instagram</span>
          </a>
        </div>

        <div className="mt-8 pt-5 border-t border-white/25">
          <p className="text-[13px] text-white/90">
            Feito por{' '}
            <a
              href="https://biositeai.biositesai.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors"
            >
              BiositesAi
            </a>{' '}
            com ♥️
          </p>
        </div>
      </footer>
    </>
  );
};
