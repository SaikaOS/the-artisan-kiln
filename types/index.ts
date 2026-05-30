export interface TileItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  pattern: TilePattern;
  color: string;
  accentColor: string;
}

export type TilePattern =
  | "ocean-wave"
  | "forest-fern"
  | "terracotta-dot"
  | "yellow-star"
  | "blue-cross"
  | "red-flower"
  | "teal-bird"
  | "gold-diamond"
  | "empty";

export interface CartState {
  items: TileItem[];
  shippingCost: number;
}

export interface DesignGridState {
  grid: (TilePattern | null)[][];
  selectedTile: TilePattern | null;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  projectNotes: string;
}

export interface PaymentInfo {
  method: "credit" | "paypal" | "apple-pay" | "bank-transfer";
  cardNumber: string;
  expiration: string;
  cvv: string;
}

export interface CheckoutState {
  customer: CustomerInfo;
  payment: PaymentInfo;
  errors: Record<string, string>;
}

export const PALETTE_TILES: { pattern: TilePattern; label: string }[] = [
  { pattern: "ocean-wave", label: "Ocean Wave" },
  { pattern: "forest-fern", label: "Forest Fern" },
  { pattern: "terracotta-dot", label: "Terracotta Dot" },
  { pattern: "yellow-star", label: "Yellow Star" },
  { pattern: "blue-cross", label: "Blue Cross" },
  { pattern: "red-flower", label: "Red Flower" },
  { pattern: "teal-bird", label: "Teal Bird" },
  { pattern: "gold-diamond", label: "Gold Diamond" },
];
