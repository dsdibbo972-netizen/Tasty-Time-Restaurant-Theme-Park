import { MenuItem } from './types';

export const MOCK_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Porcini Risotto',
    description: 'Acquerello rice, forest porcini, fresh winter truffle, 36-month aged parmesan.',
    price: 32,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800',
    allergens: ['Dairy'],
    isAvailable: true,
    calories: 450
  },
  {
    id: '2',
    name: 'Wagyu Ribeye',
    description: 'A5 Miyazki wagyu, smoked bone marrow butter, heirloom baby carrots.',
    price: 85,
    category: 'Mains',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    allergens: [],
    isAvailable: true,
    calories: 780
  },
  {
    id: '3',
    name: 'Saffron Scallops',
    description: 'Hand-dived scallops, Persian saffron emulsion, squid ink coral crisp.',
    price: 42,
    category: 'Starters',
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800',
    allergens: ['Shellfish', 'Dairy'],
    isAvailable: true,
    calories: 280
  },
  {
    id: '4',
    name: 'Burrata & Heirloom',
    description: 'Creamy burrata, balsamic pearls, cold-pressed basil oil, pine nuts.',
    price: 24,
    category: 'Starters',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&q=80&w=800',
    allergens: ['Dairy', 'Nuts'],
    isAvailable: true,
    calories: 320
  },
  {
    id: '5',
    name: 'Valrhona Chocolate Fondant',
    description: 'Warm liquid core, Tahitian vanilla bean gelato, sea salt caramel.',
    price: 18,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800',
    allergens: ['Dairy', 'Gluten', 'Eggs'],
    isAvailable: true,
    calories: 520
  },
  {
    id: '6',
    name: 'Golden Martini',
    description: 'Ultra-premium vodka, edible 24k gold flakes, hand-stuffed blue cheese olives.',
    price: 28,
    category: 'Drinks',
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800',
    allergens: [],
    isAvailable: true,
    calories: 180
  }
];
