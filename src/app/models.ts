export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  image?: string;
}

export interface MenuItem {
  id: number;
  restaurantId: number;
  name: string;
  price: number;
  hotDeal: boolean;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}
