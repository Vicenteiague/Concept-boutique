import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  STORE_INFO,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/boutiqueData';
import { CartItem } from './CatalogSection';
import { WhatsAppIcon } from './BrandMark';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  cart: CartItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onClearCart: () => void;
}

type DeliveryMethod = 'retirada' | 'entrega';
type PaymentMethod = 'Pix' | 'Cartão de Crédito (até 6x)' | 'Débito' | 'Dinheiro';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  cart,
  isOpen,
  onOpen,
  onClose,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('retirada');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const buildOrderMessage = () => {
    const lines = [
      `Olá, *${STORE_INFO.name}*! Gostaria de finalizar meu pedido pelo BioSite:`,
      '',
      ...cart.map(
        (item) =>
          `• ${item.quantity}x ${item.product.name} (Tam. ${item.size}) — ${formatBRL(
            item.product.price * item.quantity
          )}`
      ),
      '',
      `*Total estimado:* ${formatBRL(subtotal)}`,
      `*Recebimento:* ${
        deliveryMethod === 'retirada'
          ? 'Retirada na loja (Av. Madri, 61)'
          : 'Entrega (consultar taxa)'
      }`,
      `*Pagamento:* ${paymentMethod}`,
    ];

    if (customerName.trim()) {
      lines.push(`*Nome:* ${customerName.trim()}`);
    }

    return lines.join('\n');
  };

  return (
    <>
      {/* Floating Compact Bag Bar (visible when items are in bag) */}
      {totalItems > 0 && !isOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[460px] px-4 z-40 pointer-events-none">
          <div className="pr-16 pointer-events-auto">
            <button
              type="button"
              onClick={onOpen}
              className="w-full min-h-[54px] px-4 py-2.5 rounded-2xl bg-[#241E1B] text-white shadow-[0_12px_28px_rgba(36,30,27,0.32)] flex items-center justify-between gap-3 active:scale-[0.985] transition-transform"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#A68B6B] text-white font-bold text-[13px] flex items-center justify-center shrink-0 tabular-nums">
                  {totalItems}
                </span>
                <div className="text-left min-w-0">
                  <p className="text-[13px] font-semibold leading-tight truncate">
                    Ver sacola
                  </p>
                  <p className="text-[11.5px] text-white/75 leading-tight tabular-nums">
                    {formatBRL(subtotal)}
                  </p>
                </div>
              </div>

              <span className="text-[12.5px] font-semibold text-[#E6D1B8] whitespace-nowrap shrink-0">
                Finalizar →
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Slide-Up Sacola de Pedidos Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Sacola de pedidos"
          onClick={onClose}
        >
          <div
            className="w-full max-w-[460px] max-h-[90vh] bg-[#F8F4F0] rounded-t-[28px] sm:rounded-[28px] flex flex-col overflow-hidden shadow-2xl border border-[#EDE5DC]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EDE5DC]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#8F7556]" />
                <h2 className="font-serif text-[20px] font-bold text-[#241E1B]">
                  Sua sacola ({totalItems})
                </h2>
              </div>
              <div className="flex items-center gap-1">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Limpar sacola"
                    className="w-9 h-9 rounded-full text-[#746B65] hover:bg-[#F5EFE9] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar sacola"
                  className="w-9 h-9 rounded-full text-[#241E1B] hover:bg-[#F5EFE9] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag className="w-10 h-10 text-[#C5AC8E] mx-auto mb-3" />
                  <p className="text-[15px] font-semibold text-[#241E1B]">
                    Sua sacola está vazia
                  </p>
                  <p className="text-[13px] text-[#746B65] mt-1">
                    Adicione suas peças favoritas no catálogo para montar seu
                    pedido.
                  </p>
                </div>
              ) : (
                <>
                  {/* Items */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="flex gap-3 p-3 bg-white rounded-2xl border border-[#EDE5DC]"
                      >
                        <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#EFE8E0] shrink-0">
                          <SafeImage
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <p className="text-[14px] font-semibold text-[#241E1B] truncate">
                              {item.product.name}
                            </p>
                            <p className="text-[12px] text-[#746B65]">
                              Tamanho: {item.size}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <span className="font-serif text-[15px] font-bold text-[#8B6F4E] tabular-nums">
                              {formatBRL(item.product.price * item.quantity)}
                            </span>

                            <div className="inline-flex items-center gap-2 bg-[#F6F1EB] rounded-full px-1.5 py-1 border border-[#E5DBD0]">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity(
                                    item.product.id,
                                    item.size,
                                    -1
                                  )
                                }
                                aria-label="Diminuir quantidade"
                                className="w-6 h-6 rounded-full bg-white text-[#241E1B] flex items-center justify-center shadow-2xs"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-[13px] font-semibold w-4 text-center tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity(
                                    item.product.id,
                                    item.size,
                                    1
                                  )
                                }
                                aria-label="Aumentar quantidade"
                                className="w-6 h-6 rounded-full bg-taupe-metallic text-white flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Order Preferences */}
                  <div className="bg-white rounded-2xl border border-[#EDE5DC] p-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-[12.5px] font-semibold text-[#241E1B] mb-1.5"
                      >
                        Seu nome (opcional)
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: Ana Paula"
                        className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F8F4F0] border border-[#E5DBD0] text-[14px] text-[#241E1B] placeholder:text-[#9A9089] focus:outline-none focus:border-[#A68B6B]"
                      />
                    </div>

                    <div>
                      <p className="text-[12.5px] font-semibold text-[#241E1B] mb-1.5">
                        Como deseja receber?
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'retirada', label: 'Retirada na loja' },
                            { id: 'entrega', label: 'Entrega' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDeliveryMethod(opt.id)}
                            className={`min-h-[40px] px-3 rounded-xl text-[13px] font-semibold transition-all ${
                              deliveryMethod === opt.id
                                ? 'bg-taupe-metallic text-white'
                                : 'bg-[#F8F4F0] text-[#241E1B] border border-[#E5DBD0]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[12.5px] font-semibold text-[#241E1B] mb-1.5">
                        Forma de pagamento
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            'Pix',
                            'Cartão de Crédito (até 6x)',
                            'Débito',
                            'Dinheiro',
                          ] as PaymentMethod[]
                        ).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-[12px] font-semibold leading-tight transition-all ${
                              paymentMethod === method
                                ? 'bg-[#EAE0D3] text-[#241E1B] border border-[#A68B6B]'
                                : 'bg-[#F8F4F0] text-[#746B65] border border-[#E5DBD0]'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-4 bg-white border-t border-[#EDE5DC]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[14px] text-[#746B65]">Total</span>
                  <div className="text-right">
                    <p className="font-serif text-[21px] font-bold text-[#8B6F4E] leading-tight tabular-nums">
                      {formatBRL(subtotal)}
                    </p>
                    <p className="text-[11.5px] text-[#746B65] tabular-nums">
                      ou 6x de {formatBRL(subtotal / 6)} no cartão
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(buildOrderMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5C] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(37,211,102,0.3)] active:scale-[0.985] transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Enviar pedido pelo WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
