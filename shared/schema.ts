import { z } from "zod";

// ==================== ENUMS ====================

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum NotificationType {
  ORDER_UPDATE = 'order_update',
  PRICE_DROP = 'price_drop',
  BACK_IN_STOCK = 'back_in_stock',
  PROMOTION = 'promotion',
  REVIEW_REQUEST = 'review_request',
  MESSAGE = 'message',
}

// ==================== USER ====================

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
  first_name: z.string(),
  last_name: z.string(),
  phone: z.string().optional(),
  avatar: z.string().optional(),
  created_at: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true, created_at: true });
export const publicUserSchema = userSchema.omit({ password: true });

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type PublicUser = z.infer<typeof publicUserSchema>;

// ==================== CATEGORY ====================

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
  parent_id: z.string().optional(),
});

export const insertCategorySchema = categorySchema.omit({ id: true });
export type Category = z.infer<typeof categorySchema>;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

// ==================== SELLER ====================

export const sellerSchema = z.object({
  id: z.string(),
  name: z.string(),
  logo: z.string().optional(),
  rating: z.number(),
  total_sales: z.number(),
  verified: z.boolean(),
});

export const insertSellerSchema = sellerSchema.omit({ id: true });
export type Seller = z.infer<typeof sellerSchema>;
export type InsertSeller = z.infer<typeof insertSellerSchema>;

// ==================== PRODUCT ====================

export const productImageSchema = z.object({
  id: z.string(),
  url: z.string(),
  alt: z.string(),
  is_primary: z.boolean(),
});

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  compare_price: z.number().optional(),
  stock: z.number(),
  sku: z.string(),
  images: z.array(productImageSchema),
  category_id: z.string(),
  seller_id: z.string(),
  rating: z.number(),
  review_count: z.number(),
  specifications: z.record(z.string(), z.string()).optional(),
  created_at: z.string(),
});

export const insertProductSchema = productSchema.omit({ id: true, created_at: true, rating: true, review_count: true });
export type Product = z.infer<typeof productSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type ProductImage = z.infer<typeof productImageSchema>;

// ==================== ADDRESS ====================

export const addressSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  street: z.string(),
  city: z.string(),
  state: z.string(),
  postal_code: z.string(),
  country: z.string(),
  is_default: z.boolean(),
});

export const insertAddressSchema = addressSchema.omit({ id: true });
export type Address = z.infer<typeof addressSchema>;
export type InsertAddress = z.infer<typeof insertAddressSchema>;

// ==================== PAYMENT METHOD ====================

export const paymentMethodSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  type: z.enum(['card', 'paypal', 'bank_transfer']),
  last_four: z.string().optional(),
  brand: z.string().optional(),
  is_default: z.boolean(),
});

export const insertPaymentMethodSchema = paymentMethodSchema.omit({ id: true });
export type PaymentMethod = z.infer<typeof paymentMethodSchema>;
export type InsertPaymentMethod = z.infer<typeof insertPaymentMethodSchema>;

// ==================== CART ====================

export const cartItemSchema = z.object({
  id: z.string(),
  cart_id: z.string(),
  product_id: z.string(),
  quantity: z.number(),
  selected_variant: z.record(z.string(), z.string()).optional(),
});

export const cartSchema = z.object({
  id: z.string(),
  user_id: z.string(),
});

export const insertCartItemSchema = cartItemSchema.omit({ id: true });
export const insertCartSchema = cartSchema.omit({ id: true });
export type CartItem = z.infer<typeof cartItemSchema>;
export type Cart = z.infer<typeof cartSchema>;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type InsertCart = z.infer<typeof insertCartSchema>;

// ==================== ORDER ====================

export const orderItemSchema = z.object({
  id: z.string(),
  order_id: z.string(),
  product_id: z.string(),
  quantity: z.number(),
  price: z.number(),
  selected_variant: z.record(z.string(), z.string()).optional(),
});

export const orderSchema = z.object({
  id: z.string(),
  order_number: z.string(),
  user_id: z.string(),
  subtotal: z.number(),
  tax: z.number(),
  shipping: z.number(),
  total: z.number(),
  status: z.nativeEnum(OrderStatus),
  payment_method_id: z.string(),
  shipping_address_id: z.string(),
  tracking_number: z.string().optional(),
  notes: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const insertOrderSchema = orderSchema.omit({ id: true, order_number: true, created_at: true, updated_at: true });
export const insertOrderItemSchema = orderItemSchema.omit({ id: true });
export type Order = z.infer<typeof orderSchema>;
export type OrderItem = z.infer<typeof orderItemSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;

// ==================== REVIEW ====================

export const reviewSchema = z.object({
  id: z.string(),
  product_id: z.string(),
  user_id: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string(),
  images: z.array(z.string()).optional(),
  helpful_count: z.number(),
  created_at: z.string(),
});

export const insertReviewSchema = reviewSchema.omit({ id: true, helpful_count: true, created_at: true });
export type Review = z.infer<typeof reviewSchema>;
export type InsertReview = z.infer<typeof insertReviewSchema>;

// ==================== WISHLIST ====================

export const wishlistItemSchema = z.object({
  id: z.string(),
  wishlist_id: z.string(),
  product_id: z.string(),
  added_at: z.string(),
});

export const wishlistSchema = z.object({
  id: z.string(),
  user_id: z.string(),
});

export const insertWishlistSchema = wishlistSchema.omit({ id: true });
export const insertWishlistItemSchema = wishlistItemSchema.omit({ id: true, added_at: true });
export type Wishlist = z.infer<typeof wishlistSchema>;
export type WishlistItem = z.infer<typeof wishlistItemSchema>;
export type InsertWishlist = z.infer<typeof insertWishlistSchema>;
export type InsertWishlistItem = z.infer<typeof insertWishlistItemSchema>;

// ==================== NOTIFICATION ====================

export const notificationSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  type: z.nativeEnum(NotificationType),
  title: z.string(),
  message: z.string(),
  link: z.string().optional(),
  read: z.boolean(),
  created_at: z.string(),
});

export const insertNotificationSchema = notificationSchema.omit({ id: true, created_at: true });
export type Notification = z.infer<typeof notificationSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;

// ==================== AUTH ====================

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  first_name: z.string(),
  last_name: z.string(),
  phone: z.string().optional(),
});

export const refreshTokenSchema = z.object({
  refresh: z.string(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
