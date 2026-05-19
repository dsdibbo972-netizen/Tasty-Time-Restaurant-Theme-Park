export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks' | 'Specials';
  imageUrl: string;
  allergens: string[];
  isAvailable: boolean;
  calories: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  createdAt: string;
  deliveryAddress: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  discountCode: string;
  expiryDate: string;
  imageUrl: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  loyaltyPoints: number;
  role: 'customer' | 'admin';
}
