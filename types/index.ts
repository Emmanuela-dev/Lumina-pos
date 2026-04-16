export type Product = {
  id: string;
  name: string;
  price: number; // in cents or standard unit, we'll assume KES standard units for total calculation
  stock: number;
};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export type PaymentMethod = "cash" | "mpesa" | "card" | "evaluation";

export type Sale = {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  createdAt: string; // ISO string
};
