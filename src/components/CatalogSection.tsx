import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  CATALOG_CATEGORY_FILTERS,
  CATALOG_PRODUCTS,
  CatalogCategory,
  Product,
  formatBRL,
} from '../data/boutiqueData';
import { SectionHeading } from './BrandMark';
import { SafeImage } from './SafeImage';

export type SortOption = 'relevancia' | 'menor' | 'maior';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CatalogSectionProps {
  activeCategory: CatalogCategory;
  onChangeCategory: (category: CatalogCategory) => void;
  cart: CartItem[];
  onAddToCart: (product: Product, size?: string) => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
}

const SORT_LABELS: Record<SortOption, string> = {
  relevancia: 'Relevância',
  menor: 'Menor preço',
  maior: 'Maior preço',
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onChangeCategory,
  cart,
  onAddToCart,
  onUpdateQuantity,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('relevancia');
  const [sortModalOpen, setSortModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'Tudo'
        ? [...CATALOG_PRODUCTS]
        : CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);

    if (sortBy === 'menor') {
      base.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'maior') {
      base.sort((a, b) => b.price - a.price);
    } else {
      base.sort((a, b) => a.relevanceOrder - b.relevanceOrder);
    }
    return base;
  }, [activeCategory, sortBy]);

  const getProductTotalQty = (productId: string) =>
    cart
      .filter((item) => item.product.id === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || 'M');
  };

  return (
    <section className="px-4 pt-10" id="catalogo">
      <SectionHeading
        title="Nosso catálogo"
        subtitle="Escolha os produtos, toque em Adicionar e envie o pedido pelo WhatsApp."
      />

      {/* Circular Category Story-Style Filters */}
      <div className="flex gap-3.5 overflow-x-auto no-scrollbar pt-5 pb-3 -mx-4 px-4">
        {CATALOG_CATEGORY_FILTERS.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChangeCategory(cat.id)}
              className="flex flex-col items-center gap-1.5 shrink-0 group focus-visible:outline-none"
            >
              <div
                className={`w-[68px] h-[68px] rounded-full p-[3px] transition-all duration-200 ${
                  isActive
                    ? 'border-2 border-[#9E8363] shadow-[0_4px_14px_rgba(143,117,86,0.22)]'
                    : 'border-2 border-transparent group-hover:border-[#D9CBB9]'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#ECE5DC] flex items-center justify-center">
                  {cat.image ? (
                    <SafeImage
                      src={cat.image}
                      alt={`Filtrar por ${cat.label}`}
                      fallbackLabel={cat.label}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <LayoutGrid
                      className={`w-6 h-6 ${
                        isActive ? 'text-[#8F7556]' : 'text-[#746B65]'
                      }`}
                    />
                  )}
                </div>
              </div>
              <span
                className={`text-[12.5px] leading-tight whitespace-nowrap ${
                  isActive
                    ? 'font-semibold text-[#8F7556]'
                    : 'font-medium text-[#241E1B]'
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sort Pill & View Toggle Toolbar */}
      <div className="flex items-center justify-between gap-3 mt-2">
        <button
          type="button"
          onClick={() => setSortModalOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={sortModalOpen}
          className="inline-flex items-center gap-2.5 px-4 min-h-[42px] rounded-full bg-white border border-[#E5DBD0] text-[14px] font-medium text-[#241E1B] shadow-[0_2px_10px_rgba(90,70,50,0.04)] hover:border-[#C5AC8E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
        >
          <span>{SORT_LABELS[sortBy]}</span>
          <ChevronDown className="w-4 h-4 text-[#746B65]" />
        </button>

        {/* Segmented Grid / List Toggle */}
        <div
          className="inline-flex items-center p-1 rounded-full bg-[#EFE9E1] border border-[#E5DBD0]"
          role="group"
          aria-label="Modo de visualização do catálogo"
        >
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Visualização em grade"
            aria-pressed={viewMode === 'grid'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              viewMode === 'grid'
                ? 'bg-[#A68B6B] text-white shadow-xs'
                : 'text-[#746B65] hover:text-[#241E1B]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="Visualização em lista"
            aria-pressed={viewMode === 'list'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              viewMode === 'list'
                ? 'bg-[#A68B6B] text-white shadow-xs'
                : 'text-[#746B65] hover:text-[#241E1B]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-3 text-[13px] text-[#746B65] tabular-nums">
        Exibindo {filteredProducts.length}{' '}
        {filteredProducts.length === 1 ? 'produto' : 'produtos'}
      </p>

      {/* Product Grid / List */}
      {filteredProducts.length === 0 ? (
        <div className="mt-4 bg-white rounded-[20px] border border-[#EDE5DC] p-8 text-center">
          <p className="text-[15px] font-semibold text-[#241E1B]">
            Nenhuma peça encontrada nesta categoria.
          </p>
          <button
            type="button"
            onClick={() => onChangeCategory('Tudo')}
            className="mt-3 px-4 py-2 rounded-full bg-[#EAE0D3] text-[#2A221E] text-sm font-semibold"
          >
            Ver todos os produtos
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'mt-3.5 grid grid-cols-2 gap-3.5'
              : 'mt-3.5 flex flex-col gap-3.5'
          }
        >
          {filteredProducts.map((product) => {
            const installmentValue = product.price / product.installments;
            const totalQty = getProductTotalQty(product.id);
            const defaultSize = product.sizes[0] || 'M';

            return (
              <article
                key={product.id}
                className={`bg-white rounded-[20px] border border-[#EDE5DC] shadow-boutique overflow-hidden flex ${
                  viewMode === 'grid' ? 'flex-col' : 'flex-row'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openProductDetail(product)}
                  className={`relative bg-[#EFE8E0] overflow-hidden shrink-0 group text-left ${
                    viewMode === 'grid'
                      ? 'aspect-[4/4.6] w-full'
                      : 'w-[132px] min-h-[168px]'
                  }`}
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-3.5 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#241E1B] leading-snug line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#746B65] line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      className="mt-1 inline-block text-[13px] font-medium text-[#8B6F4E] underline underline-offset-4 decoration-[#C4AA88] hover:text-[#6E563B]"
                    >
                      Ver mais
                    </button>
                  </div>

                  <div className="mt-3">
                    <span className="block text-[11.5px] text-[#746B65]">
                      A partir de
                    </span>
                    <p className="font-serif text-[18px] font-bold text-[#8B6F4E] leading-tight tabular-nums">
                      {formatBRL(product.price)}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#746B65] tabular-nums">
                      ou {product.installments}x de{' '}
                      <strong className="font-semibold text-[#241E1B]">
                        {formatBRL(installmentValue)}
                      </strong>
                    </p>

                    {totalQty > 0 ? (
                      <div className="mt-3 flex items-center justify-between min-h-[40px] px-1.5 rounded-full bg-[#F5EFE7] border border-[#D4C3AE]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(product.id, defaultSize, -1)
                          }
                          aria-label={`Remover uma unidade de ${product.name}`}
                          className="w-8 h-8 rounded-full bg-white text-[#241E1B] flex items-center justify-center shadow-xs active:scale-90 transition-transform"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[13.5px] font-bold text-[#241E1B] tabular-nums">
                          {totalQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, defaultSize)}
                          aria-label={`Adicionar mais uma unidade de ${product.name}`}
                          className="w-8 h-8 rounded-full bg-taupe-metallic text-white flex items-center justify-center shadow-xs active:scale-90 transition-transform"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, defaultSize)}
                        className="mt-3 w-full min-h-[40px] px-3 py-2 rounded-full bg-white border border-[#DED4C8] text-[13.5px] font-semibold text-[#241E1B] hover:border-[#A68B6B] hover:bg-[#FAF6F1] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68B6B]"
                      >
                        Adicionar
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Sort Radio Dialog (matching Screenshot 12-06-19) */}
      {sortModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] px-5"
          role="dialog"
          aria-modal="true"
          aria-label="Ordenar produtos"
          onClick={() => setSortModalOpen(false)}
        >
          <div
            className="w-full max-w-[400px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-[#EDE5DC]"
            onClick={(e) => e.stopPropagation()}
          >
            {(['relevancia', 'menor', 'maior'] as SortOption[]).map(
              (option, index) => {
                const isSelected = sortBy === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSortBy(option);
                      setSortModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-6 py-4.5 text-left text-[17px] text-[#241E1B] hover:bg-[#FAF7F3] transition-colors ${
                      index > 0 ? 'border-t border-[#F0EAE3]' : ''
                    }`}
                  >
                    <span className={isSelected ? 'font-semibold' : 'font-normal'}>
                      {SORT_LABELS[option]}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'border-[#8B6F4E]'
                          : 'border-[#746B65]/60'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-3 h-3 rounded-full bg-[#8B6F4E]" />
                      )}
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      )}

      {/* Product Detail Bottom Sheet Modal ("Ver mais") */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-[460px] max-h-[90vh] bg-[#F8F4F0] rounded-t-[28px] sm:rounded-[28px] overflow-y-auto shadow-2xl border border-[#EDE5DC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/4.2] w-full bg-[#EFE8E0]">
              <SafeImage
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fallbackLabel={selectedProduct.name}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Fechar detalhes do produto"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs text-[#241E1B] shadow-md flex items-center justify-center hover:bg-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 bg-white">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#A68B6B]">
                {selectedProduct.category}
              </p>
              <h3 className="mt-1 font-serif text-[23px] font-bold text-[#241E1B] leading-tight">
                {selectedProduct.name}
              </h3>

              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="font-serif text-[24px] font-bold text-[#8B6F4E] tabular-nums">
                  {formatBRL(selectedProduct.price)}
                </span>
                <span className="text-[13px] text-[#746B65] tabular-nums">
                  ou {selectedProduct.installments}x de{' '}
                  {formatBRL(
                    selectedProduct.price / selectedProduct.installments
                  )}
                </span>
              </div>

              <p className="mt-3.5 text-[14px] leading-relaxed text-[#5C534E]">
                {selectedProduct.fullDescription}
              </p>

              {/* Size selector */}
              <div className="mt-5">
                <p className="text-[13px] font-semibold text-[#241E1B] mb-2">
                  Selecione o tamanho
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[46px] min-h-[42px] px-3.5 rounded-xl text-[13.5px] font-semibold transition-all ${
                          active
                            ? 'bg-taupe-metallic text-white shadow-xs'
                            : 'bg-[#F8F4F0] text-[#241E1B] border border-[#E5DBD0] hover:border-[#A68B6B]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(
                    selectedProduct,
                    selectedSize || selectedProduct.sizes[0] || 'M'
                  );
                  setSelectedProduct(null);
                }}
                className="mt-6 w-full min-h-[50px] px-5 py-3 rounded-xl bg-taupe-metallic text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(143,117,86,0.28)] active:scale-[0.985] transition-transform"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span>Adicionar à sacola</span>
              </button>

              <p className="mt-3 text-center text-[12px] text-[#746B65] flex items-center justify-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#8F7556]" />
                <span>Retirada grátis em Contagem ou entrega rápida</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
