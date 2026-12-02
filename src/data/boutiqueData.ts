export const STORE_INFO = {
  name: 'F.Concept Boutique',
  tagline: 'Te vestindo com a moda elegante e atemporal',
  city: 'Contagem/MG',
  addressShort: 'Av. Madri, 61 - Santa Cruz Industrial, Contagem',
  addressFull: 'Avenida Madri, 61, Santa Cruz Industrial, Contagem - MG',
  phoneDisplay: '(31) 99197-3393',
  phoneRaw: '5531991973393',
  instagramHandle: '@f.concept_boutique',
  instagramUrl: 'https://www.instagram.com/f.concept_boutique/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Avenida+Madri,+61,+Santa+Cruz+Industrial,+Contagem+-+MG',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Avenida+Madri,+61,+Santa+Cruz+Industrial,+Contagem+-+MG&output=embed',
  googleReviewUrl:
    'https://www.google.com/search?q=F.Concept+Boutique+Contagem+MG+avaliacoes',
  hoursSummary: 'seg a sex: 09:00–19:00 · sáb: 09:00–14:00 · dom: Fechado',
  pixReceiver: 'F.Concept Boutique',
  pixPayload:
    '00020126580014BR.GOV.BCB.PIX0136fconcept.boutique.contagem@pix.com.br5204000053039865802BR5918F.CONCEPT BOUTIQUE6008CONTAGEM62160512FCONCEPTLOJA6304B7A9',
};

export const BOUTIQUE_IMAGES = {
  hero: '/src/assets/images/hero_boutique_rack_1796228113256.jpg',
  skirtLook: '/src/assets/images/look_editorial_skirt_1796228115113.jpg',
  tailoredSet: '/src/assets/images/look_tailored_set_1796228115660.jpg',
  floralDress: '/src/assets/images/product_floral_dress_1796228116722.jpg',
  tshirtSummer: '/src/assets/images/product_tshirt_summer_1796228123171.jpg',
  denimJeans: '/src/assets/images/product_denim_jeans_1796228117796.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  likes: number;
  productTitle: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: BOUTIQUE_IMAGES.skirtLook,
    alt: 'Modelo usando blusa preta halter e saia evasê off-white em viscolinho com cinto',
    caption:
      '✨ Saia evasê em viscolinho, possui bolsos, passante e caimento impecável para looks atemporais.',
    likes: 128,
    productTitle: 'Saia Evasê Viscolinho',
  },
  {
    id: 'ig-2',
    image: BOUTIQUE_IMAGES.tailoredSet,
    alt: 'Conjunto alfaiataria creme monocromático com cinto caramelo e bolsa estruturada',
    caption:
      '✨ Looks elegantes para sua confraternização chegarem com tudo! Alfaiataria leve que valoriza cada detalhe.',
    likes: 164,
    productTitle: 'Conjunto Alfaiataria',
  },
  {
    id: 'ig-3',
    image: BOUTIQUE_IMAGES.floralDress,
    alt: 'Vestido midi off-white com estampa floral azul e taupe e bolsa de palha',
    caption:
      '🤍 Alfaiataria leve e vestidos fluidos em tons neutros para o dia a dia com sofisticação.',
    likes: 142,
    productTitle: 'Vestido Midi Floral',
  },
  {
    id: 'ig-4',
    image: BOUTIQUE_IMAGES.tshirtSummer,
    alt: 'Camiseta T-Shirt branca com estampa floral hibisco e calça bege de linho',
    caption:
      '🌸 T-Shirts em algodão premium com estampa exclusiva para combinar com nossa linha em linho.',
    likes: 97,
    productTitle: 'Camiseta T-Shirt Floral',
  },
];

export interface CategoryShowcaseItem {
  id: string;
  name: string;
  catalogFilter: CatalogCategory;
  startingPrice: number;
  image: string;
  alt: string;
}

export type CatalogCategory =
  | 'Tudo'
  | 'Camisetas'
  | 'Conjuntos'
  | 'Vestidos'
  | 'Calças'
  | 'Acessórios';

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: 'cat-vestidos',
    name: 'Vestidos',
    catalogFilter: 'Vestidos',
    startingPrice: 129.9,
    image: BOUTIQUE_IMAGES.floralDress,
    alt: 'Coleção de vestidos femininos F.Concept Boutique',
  },
  {
    id: 'cat-camisetas',
    name: 'Camisetas',
    catalogFilter: 'Camisetas',
    startingPrice: 59.9,
    image: BOUTIQUE_IMAGES.tshirtSummer,
    alt: 'Camisetas femininas elegantes F.Concept Boutique',
  },
  {
    id: 'cat-conjuntos',
    name: 'Conjuntos',
    catalogFilter: 'Conjuntos',
    startingPrice: 159.9,
    image: BOUTIQUE_IMAGES.tailoredSet,
    alt: 'Conjuntos de alfaiataria feminina F.Concept Boutique',
  },
  {
    id: 'cat-calcas',
    name: 'Calças',
    catalogFilter: 'Calças',
    startingPrice: 149.9,
    image: BOUTIQUE_IMAGES.denimJeans,
    alt: 'Calças jeans e alfaiataria F.Concept Boutique',
  },
  {
    id: 'cat-bolsas',
    name: 'Bolsas & Acessórios',
    catalogFilter: 'Acessórios',
    startingPrice: 89.9,
    image: BOUTIQUE_IMAGES.hero,
    alt: 'Bolsas estruturadas e acessórios F.Concept Boutique',
  },
];

export interface CatalogCategoryPill {
  id: CatalogCategory;
  label: string;
  image?: string;
}

export const CATALOG_CATEGORY_FILTERS: CatalogCategoryPill[] = [
  { id: 'Tudo', label: 'Tudo' },
  { id: 'Camisetas', label: 'Camisetas', image: BOUTIQUE_IMAGES.tshirtSummer },
  { id: 'Conjuntos', label: 'Conjuntos', image: BOUTIQUE_IMAGES.tailoredSet },
  { id: 'Vestidos', label: 'Vestidos', image: BOUTIQUE_IMAGES.floralDress },
  { id: 'Calças', label: 'Calças', image: BOUTIQUE_IMAGES.denimJeans },
  { id: 'Acessórios', label: 'Acessórios', image: BOUTIQUE_IMAGES.hero },
];

export interface Product {
  id: string;
  name: string;
  category: Exclude<CatalogCategory, 'Tudo'>;
  shortDescription: string;
  fullDescription: string;
  price: number;
  installments: number;
  image: string;
  sizes: string[];
  isNew?: boolean;
  relevanceOrder: number;
}

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'prod-tshirt-floral',
    name: 'Camiseta T-Shirt Floral',
    category: 'Camisetas',
    shortDescription:
      'Camiseta T-Shirt em algodão macio. Peças práticas e estilosas para o dia a dia.',
    fullDescription:
      'Camiseta T-Shirt confeccionada em malha 100% algodão penteado com toque suave e estampa botânica exclusiva em aquarela. Modelagem confortável que transita do casual ao elegante com alfaiataria.',
    price: 79.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.tshirtSummer,
    sizes: ['P', 'M', 'G', 'GG'],
    isNew: true,
    relevanceOrder: 1,
  },
  {
    id: 'prod-conjunto-alfaiataria',
    name: 'Conjunto Alfaiataria',
    category: 'Conjuntos',
    shortDescription:
      'Conjunto Alfaiataria off-white. Combinações que unem leveza e sofisticação.',
    fullDescription:
      'Conjunto de blusa sem mangas e calça pantalona de cintura alta em crepe de alfaiataria com caimento impecável. Versátil para eventos, trabalho ou confraternizações.',
    price: 159.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.tailoredSet,
    sizes: ['P', 'M', 'G'],
    isNew: true,
    relevanceOrder: 2,
  },
  {
    id: 'prod-vestido-midi-floral',
    name: 'Vestido Midi Floral',
    category: 'Vestidos',
    shortDescription:
      'Vestido midi fluido em tecido leve com estampa delicada e caimento perfeito.',
    fullDescription:
      'Vestido midi em viscose premium com estampa floral azul e taupe sobre fundo off-white. Decote suave e saia fluida que garante frescor, movimento e elegância atemporal.',
    price: 149.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.floralDress,
    sizes: ['P', 'M', 'G', 'GG'],
    isNew: true,
    relevanceOrder: 3,
  },
  {
    id: 'prod-calca-jeans-consciencia',
    name: 'Calça Jeans Consciência',
    category: 'Calças',
    shortDescription:
      'Modelagem wide leg cintura alta com lavagem média clássica e vestibilidade impecável.',
    fullDescription:
      'A famosa Calça Jeans Consciência com cintura alta que modela sem apertar e perna wide leg alongada. Algodão encorpado de alta durabilidade, perfeita com salto ou tênis.',
    price: 179.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.denimJeans,
    sizes: ['36', '38', '40', '42', '44'],
    relevanceOrder: 4,
  },
  {
    id: 'prod-saia-evase-viscolinho',
    name: 'Saia Evasê Viscolinho',
    category: 'Conjuntos',
    shortDescription:
      'Saia evasê em viscolinho com bolsos laterais, passantes e cinto delicado.',
    fullDescription:
      'Saia midi evasê confeccionada em viscolinho natural com forro, bolsos funcionais, botões frontais forrados e cinto fino com fivela dourada. Essencial no guarda-roupa elegante.',
    price: 129.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.skirtLook,
    sizes: ['P', 'M', 'G'],
    isNew: true,
    relevanceOrder: 5,
  },
  {
    id: 'prod-bolsa-estruturada-camel',
    name: 'Bolsa Estruturada Camel',
    category: 'Acessórios',
    shortDescription:
      'Bolsa feminina estruturada em tom caramelo com ferragens douradas atemporais.',
    fullDescription:
      'Bolsa estruturada com acabamento sofisticado, alça de mão e alça tiracolo ajustável, fechamento em metal dourado escovado e divisória interna prática para o dia a dia.',
    price: 119.9,
    installments: 6,
    image: BOUTIQUE_IMAGES.hero,
    sizes: ['Único'],
    relevanceOrder: 6,
  },
];

export const SPECIAL_OFFER = {
  badge: 'OFERTA',
  title: 'OFERTA ESPECIAL',
  subtitle: 'O jeans que você vai se apaixonar',
  productName: 'Calça Jeans Consciência',
  productId: 'prod-calca-jeans-consciencia',
  price: 179.9,
  image: BOUTIQUE_IMAGES.denimJeans,
  ctaLabel: 'Garantir minha oferta',
};

export const STORE_TAGS: { label: string; filter: CatalogCategory }[] = [
  { label: 'LOJA DE ROUPAS', filter: 'Tudo' },
  { label: 'MODA FEMININA', filter: 'Tudo' },
  { label: 'VESTIDOS', filter: 'Vestidos' },
  { label: 'CAMISETAS', filter: 'Camisetas' },
  { label: 'BOLSAS', filter: 'Acessórios' },
  { label: 'ACESSÓRIOS', filter: 'Acessórios' },
  { label: 'SEMIJOIAS', filter: 'Acessórios' },
  { label: 'CONJUNTOS FEMININOS', filter: 'Conjuntos' },
  { label: 'MACACÕES', filter: 'Vestidos' },
  { label: 'MACAQUINHOS', filter: 'Vestidos' },
  { label: 'RETIRADA NA LOJA', filter: 'Tudo' },
  { label: 'ENTREGA', filter: 'Tudo' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Onde fica a F.Concept Boutique?',
    answer:
      'Estamos localizados na Avenida Madri, 61, no bairro Santa Cruz Industrial, em Contagem - MG. Você pode abrir a rota direto no Google Maps aqui na página e vir nos visitar!',
  },
  {
    question: 'Quais produtos encontro na F.Concept Boutique?',
    answer:
      'Oferecemos uma curadoria completa de moda feminina elegante e atemporal: vestidos, camisetas, conjuntos de alfaiataria, calças jeans e sociais, shorts, macacões, macaquinhos, bolsas, semijoias e acessórios.',
  },
  {
    question: 'Qual é o horário de funcionamento da loja?',
    answer:
      'Atendemos de segunda a sexta-feira, das 09:00 às 19:00, e aos sábados, das 09:00 às 14:00. Aos domingos nossa loja física permanece fechada.',
  },
  {
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos pagamento via Pix (com QR Code e Pix copia e cola disponíveis aqui no site), cartão de crédito com parcelamento em até 6x, cartão de débito e dinheiro.',
  },
  {
    question: 'A F.Concept Boutique realiza entregas?',
    answer:
      'Sim! Trabalhamos com retirada gratuita na nossa loja em Contagem e também realizamos entregas rápidas para sua região. Consulte condições e prazos diretamente pelo WhatsApp.',
  },
];
