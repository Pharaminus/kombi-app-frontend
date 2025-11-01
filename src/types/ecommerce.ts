export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  avatar?: string;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  street: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_price?: number;
  stock: number;
  sku: string;
  images: ProductImage[];
  category: Category;
  seller: Seller;
  rating: number;
  review_count: number;
  specifications?: Record<string, string>;
  created_at: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  is_primary: boolean;
}

export interface Seller {
  id: string;
  name: string;
  logo?: string;
  rating: number;
  total_sales: number;
  verified: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selected_variant?: Record<string, string>;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface Order {
  id: string;
  order_number: string;
  user: User;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  payment_method: string;
  shipping_address: Address;
  tracking_number?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  selected_variant?: Record<string, string>;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export interface Review {
  id: string;
  product_id: string;
  user: User;
  rating: number;
  comment: string;
  images?: string[];
  helpful_count: number;
  created_at: string;
}

export interface Wishlist {
  id: string;
  user_id: string;
  products: Product[];
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  created_at: string;
}

export enum NotificationType {
  ORDER_UPDATE = 'order_update',
  PRICE_DROP = 'price_drop',
  BACK_IN_STOCK = 'back_in_stock',
  PROMOTION = 'promotion',
  REVIEW_REQUEST = 'review_request',
  MESSAGE = 'message',
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank_transfer';
  last_four?: string;
  brand?: string;
  is_default: boolean;
}
