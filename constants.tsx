
import { Product, AffiliateProfile } from './types';

export const COLORS = {
  purple: '#7C3AED',
  red: '#EF4444',
};

export const MOCK_AFFILIATES: AffiliateProfile[] = [
  {
    id: 'aff-1',
    name: 'Hana K-Style',
    handle: '@hanastyle',
    bio: 'Curadora de moda coreana e K-pop lifestyle ✨',
    avatarUrl: 'https://picsum.photos/seed/hana/200/200',
    metrics: {
      views: 12500,
      likes: 840,
      clicks: 320,
      estimatedEarnings: 'R$ 1.240,00'
    }
  },
  {
    id: 'aff-2',
    name: 'Kim Collections',
    handle: '@kim_coll',
    bio: 'Tudo sobre acessórios e gadgets direto de Seoul.',
    avatarUrl: 'https://picsum.photos/seed/kim/200/200',
    metrics: {
      views: 5600,
      likes: 210,
      clicks: 89,
      estimatedEarnings: 'R$ 450,00'
    }
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Jaqueta Streetwear Seoul',
    description: 'Confortável e estilosa, inspirada no bairro de Hongdae.',
    imageUrl: 'https://picsum.photos/seed/k1/600/800',
    affiliateUrl: 'https://shopee.com.br',
    affiliateId: 'aff-1',
    category: 'Roupas'
  },
  {
    id: 'p2',
    title: 'Lightstick Oficial K-Pop',
    description: 'Versão limitada com bluetooth e sincronização de cores.',
    imageUrl: 'https://picsum.photos/seed/k2/600/700',
    affiliateUrl: 'https://amazon.com',
    affiliateId: 'aff-1',
    category: 'K-Pop'
  },
  {
    id: 'p3',
    title: 'Kit Skincare Glow Skin',
    description: 'Rotina de 10 passos para a pele perfeita coreana.',
    imageUrl: 'https://picsum.photos/seed/k3/600/900',
    affiliateUrl: 'https://shopee.com.br',
    affiliateId: 'aff-2',
    category: 'Beleza'
  },
  {
    id: 'p4',
    title: 'Mochila Minimalista Pastel',
    description: 'Perfeita para estudantes e fãs de estética soft coreana.',
    imageUrl: 'https://picsum.photos/seed/k4/600/600',
    affiliateUrl: 'https://amazon.com',
    affiliateId: 'aff-2',
    category: 'Acessórios'
  },
  {
    id: 'p5',
    title: 'Bucket Hat Candy Colors',
    description: 'Acessório indispensável para o look street k-style.',
    imageUrl: 'https://picsum.photos/seed/k5/600/750',
    affiliateUrl: 'https://shopee.com.br',
    affiliateId: 'aff-1',
    category: 'Acessórios'
  },
  {
    id: 'p6',
    title: 'Calça Cargo Techno Black',
    description: 'Resistente e com múltiplos bolsos para o visual idol.',
    imageUrl: 'https://picsum.photos/seed/k6/600/850',
    affiliateUrl: 'https://amazon.com',
    affiliateId: 'aff-2',
    category: 'Roupas'
  }
];

export const CATEGORIES = ['Tudo', 'Roupas', 'Acessórios', 'Beleza', 'K-Pop', 'Lifestyle'];
