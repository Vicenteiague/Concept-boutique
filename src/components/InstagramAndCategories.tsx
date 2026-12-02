import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  ChevronRight,
  Heart,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  CATEGORY_SHOWCASE,
  CatalogCategory,
  INSTAGRAM_POSTS,
  STORE_INFO,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/boutiqueData';
import {
  BoutiqueLogo,
  InstagramGlyph,
  SectionHeading,
} from './BrandMark';
import { SafeImage } from './SafeImage';

interface InstagramAndCategoriesProps {
  onSelectCategoryFilter: (cat: CatalogCategory) => void;
}

export const InstagramAndCategories: React.FC<InstagramAndCategoriesProps> = ({
  onSelectCategoryFilter,
}) => {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [following, setFollowing] = useState(false);
  const categoriesRef = useRef<HTMLDivElement | null>(null);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollCategoriesNext = () => {
    const el = categoriesRef.current;
    if (!el) return;
    const isNearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 20;
    el.scrollTo({
      left: isNearEnd ? 0 : el.scrollLeft + 216,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* E. Novidades no Instagram */}
      <section className="px-4 pt-9" id="instagram">
        <SectionHeading title="Novidades no Instagram" />

        {/* Profile Header */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 min-w-0"
          >
            <div className="p-[2.5px] rounded-full bg-instagram-gradient shrink-0">
              <div className="p-[1.5px] bg-[#F8F4F0] rounded-full">
                <BoutiqueLogo size="sm" />
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[#241E1B] leading-tight truncate">
                {STORE_INFO.name}
              </p>
              <p className="text-[13px] text-[#746B65] truncate">
                {STORE_INFO.instagramHandle}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setFollowing((prev) => !prev)}
            className={`px-4 min-h-[38px] rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BC1888] ${
              following
                ? 'bg-[#EAE0D3] text-[#2A221E] border border-[#D8CBB9]'
                : 'bg-instagram-gradient text-white shadow-[0_4px_14px_rgba(220,39,67,0.28)]'
            }`}
          >
            {following ? 'Seguindo ✓' : 'Seguir'}
          </button>
        </div>

        {/* Horizontal Instagram Posts Carousel */}
        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4">
          {INSTAGRAM_POSTS.map((post) => {
            const isLiked = !!likedIds[post.id];
            const isSaved = !!savedIds[post.id];
            const inquiryUrl = buildWhatsAppUrl(
              `Olá! Vi o look "${post.productTitle}" no Instagram da F.Concept Boutique e gostaria de mais informações.`
            );

            return (
              <article
                key={post.id}
                className="w-[248px] shrink-0 snap-start bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/5] w-full bg-[#EFE8E0] overflow-hidden">
                  <SafeImage
                    src={post.image}
                    alt={post.alt}
                    fallbackLabel={post.productTitle}
                    className="w-full h-full object-cover object-top"
                  />
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir post no Instagram"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/45 backdrop-blur-xs text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    <InstagramGlyph className="w-4 h-4" />
                  </a>
                </div>

                {/* Interaction Row */}
                <div className="px-3.5 pt-2.5 pb-3.5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        aria-label={
                          isLiked ? 'Descurtir publicação' : 'Curtir publicação'
                        }
                        className="p-1 -m-1 text-[#241E1B] hover:opacity-75 transition-transform active:scale-90"
                      >
                        <Heart
                          className={`w-[21px] h-[21px] transition-colors ${
                            isLiked
                              ? 'fill-[#E1306C] text-[#E1306C]'
                              : 'text-[#241E1B]'
                          }`}
                        />
                      </button>
                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Perguntar sobre ${post.productTitle} no WhatsApp`}
                        className="p-1 -m-1 text-[#241E1B] hover:opacity-75 transition-opacity"
                      >
                        <MessageCircle className="w-[20px] h-[20px]" />
                      </a>
                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Pedir ${post.productTitle} no WhatsApp`}
                        className="p-1 -m-1 text-[#241E1B] hover:opacity-75 transition-opacity"
                      >
                        <Send className="w-[19px] h-[19px]" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSave(post.id)}
                      aria-label={isSaved ? 'Remover dos salvos' : 'Salvar look'}
                      className="p-1 -m-1 text-[#241E1B] hover:opacity-75 transition-transform active:scale-90"
                    >
                      <Bookmark
                        className={`w-[20px] h-[20px] transition-colors ${
                          isSaved
                            ? 'fill-[#A68B6B] text-[#A68B6B]'
                            : 'text-[#241E1B]'
                        }`}
                      />
                    </button>
                  </div>

                  <p className="text-[12.5px] leading-[1.45] text-[#241E1B] line-clamp-2">
                    <strong className="font-semibold mr-1">
                      f.concept_boutique
                    </strong>
                    {post.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-width Outline Instagram CTA */}
        <a
          href={STORE_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full min-h-[46px] px-4 py-3 rounded-xl bg-white/75 border border-[#DFD4C7] text-[#241E1B] text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
        >
          <span>Ver tudo no Instagram</span>
          <ArrowUpRight className="w-4 h-4 text-[#746B65]" />
        </a>
      </section>

      {/* F. Categorias de Produtos */}
      <section className="px-4 pt-10">
        <SectionHeading
          title="Categorias de Produtos"
          subtitle="Deslize para ver mais."
        />

        <div className="relative mt-4">
          <div
            ref={categoriesRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4"
          >
            {CATEGORY_SHOWCASE.map((cat) => {
              const quoteUrl = buildWhatsAppUrl(
                `Olá! Gostaria de pedir um orçamento da categoria *${cat.name}* na F.Concept Boutique.`
              );

              return (
                <article
                  key={cat.id}
                  className="w-[196px] shrink-0 snap-start bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCategoryFilter(cat.catalogFilter)}
                    className="relative aspect-[4/4.6] w-full bg-[#EFE8E0] overflow-hidden text-left group"
                  >
                    <SafeImage
                      src={cat.image}
                      alt={cat.alt}
                      fallbackLabel={cat.name}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-3.5 flex-1 flex flex-col">
                    <h3 className="text-[16px] font-semibold text-[#241E1B] leading-snug">
                      {cat.name}
                    </h3>

                    <div className="mt-3">
                      <span className="block text-[12px] text-[#746B65]">
                        a partir de
                      </span>
                      <span className="font-serif text-[18px] font-bold text-[#8B6F4E] tabular-nums">
                        {formatBRL(cat.startingPrice)}
                      </span>
                    </div>

                    <a
                      href={quoteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 w-full min-h-[40px] px-3 py-2 rounded-xl bg-taupe-metallic text-white text-[13px] font-semibold inline-flex items-center justify-center whitespace-nowrap shadow-[0_4px_12px_rgba(143,117,86,0.22)] hover:brightness-[1.04] active:scale-[0.98] transition-all"
                    >
                      Pedir orçamento
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Floating Scroll Arrow Button */}
          <button
            type="button"
            onClick={scrollCategoriesNext}
            aria-label="Ver próximas categorias"
            className="absolute right-0 top-[42%] -translate-y-1/2 w-10 h-10 rounded-full bg-[#241E1B]/75 backdrop-blur-xs border-2 border-white text-white shadow-lg flex items-center justify-center hover:bg-[#241E1B] active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </>
  );
};
