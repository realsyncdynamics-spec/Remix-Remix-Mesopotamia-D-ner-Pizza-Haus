export type MenuCategoryId =
  | 'all'
  | 'doner'
  | 'teller'
  | 'pizza'
  | 'pide'
  | 'salate'
  | 'getraenke';

export type FulfillmentMode = 'abholung' | 'lieferung';

export interface MenuSizeOption {
  name: string;
  label: string;
  shortLabel: string;
  price: number;
}

export interface MenuExtraOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  price: number;
  image?: string;
  tag?: 'Haus-Empfehlung' | 'Bestseller' | 'Vegetarisch' | 'Scharf' | 'Hausgemacht';
  isVegetarian?: boolean;
  allergenCodes?: string[];
  allergens?: string[];
  sizes?: MenuSizeOption[];
  meatOptions?: string[];
  sauceOptions?: string[];
  extraOptions?: MenuExtraOption[];
}

export interface CartItem {
  id: string;
  menuItemId: string;
  number: string;
  name: string;
  category: string;
  basePrice: number;
  totalPrice: number;
  quantity: number;
  selectedSize?: string;
  selectedMeat?: string;
  selectedSauces: string[];
  selectedSalads?: string[];
  selectedExtras: MenuExtraOption[];
  notes?: string;
}

export interface OpeningHourDay {
  dayName: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  openTime: string;
  closeTime: string;
  openHour: number;
  openMinute: number;
  closeHour: number;
  closeMinute: number;
}

export interface DeliveryZone {
  area: string;
  distanceNote: string;
  estimatedTime: string;
  minOrderNote: string;
}

export interface Review {
  id: string;
  author: string;
  origin: string;
  text: string;
  favoriteDish: string;
}
