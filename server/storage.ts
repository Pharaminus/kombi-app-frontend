import type {
  User, InsertUser, PublicUser,
  Product, InsertProduct,
  Category, InsertCategory,
  Seller, InsertSeller,
  Cart, CartItem, InsertCartItem,
  Order, OrderItem, InsertOrder, InsertOrderItem, OrderStatus,
  Review, InsertReview,
  Wishlist, WishlistItem, InsertWishlistItem,
  Notification, InsertNotification,
  Address, InsertAddress,
  PaymentMethod, InsertPaymentMethod,
} from "../shared/schema";

// ==================== STORAGE INTERFACE ====================

export interface IStorage {
  // ===== USER =====
  users: {
    create(data: InsertUser): Promise<User>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: string, data: Partial<User>): Promise<User>;
    delete(id: string): Promise<void>;
  };

  // ===== CATEGORY =====
  categories: {
    getAll(): Promise<Category[]>;
    findById(id: string): Promise<Category | null>;
    findBySlug(slug: string): Promise<Category | null>;
    create(data: InsertCategory): Promise<Category>;
  };

  // ===== SELLER =====
  sellers: {
    getAll(): Promise<Seller[]>;
    findById(id: string): Promise<Seller | null>;
    create(data: InsertSeller): Promise<Seller>;
  };

  // ===== PRODUCT =====
  products: {
    getAll(filters?: {
      category?: string;
      search?: string;
      minPrice?: number;
      maxPrice?: number;
      sellerId?: string;
    }): Promise<Product[]>;
    findById(id: string): Promise<Product | null>;
    findBySlug(slug: string): Promise<Product | null>;
    search(query: string): Promise<Product[]>;
    getRecommended(productId: string, limit?: number): Promise<Product[]>;
    create(data: InsertProduct): Promise<Product>;
    update(id: string, data: Partial<Product>): Promise<Product>;
    updateStock(id: string, quantity: number): Promise<void>;
  };

  // ===== ADDRESS =====
  addresses: {
    findByUserId(userId: string): Promise<Address[]>;
    findById(id: string): Promise<Address | null>;
    create(data: InsertAddress): Promise<Address>;
    update(id: string, data: Partial<Address>): Promise<Address>;
    delete(id: string): Promise<void>;
    setDefault(userId: string, addressId: string): Promise<void>;
  };

  // ===== PAYMENT METHOD =====
  paymentMethods: {
    findByUserId(userId: string): Promise<PaymentMethod[]>;
    findById(id: string): Promise<PaymentMethod | null>;
    create(data: InsertPaymentMethod): Promise<PaymentMethod>;
    delete(id: string): Promise<void>;
    setDefault(userId: string, paymentMethodId: string): Promise<void>;
  };

  // ===== CART =====
  carts: {
    findByUserId(userId: string): Promise<Cart | null>;
    getCartWithItems(userId: string): Promise<{
      cart: Cart;
      items: Array<CartItem & { product: Product }>;
      subtotal: number;
      tax: number;
      shipping: number;
      total: number;
    } | null>;
    createCart(userId: string): Promise<Cart>;
    addItem(userId: string, data: InsertCartItem): Promise<CartItem>;
    updateItem(itemId: string, quantity: number): Promise<CartItem>;
    removeItem(itemId: string): Promise<void>;
    clearCart(userId: string): Promise<void>;
    findItemById(itemId: string): Promise<CartItem | null>;
  };

  // ===== ORDER =====
  orders: {
    findByUserId(userId: string): Promise<Order[]>;
    findById(id: string): Promise<Order | null>;
    getOrderWithItems(orderId: string): Promise<{
      order: Order;
      items: Array<OrderItem & { product: Product }>;
    } | null>;
    create(data: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
    updateStatus(id: string, status: OrderStatus): Promise<Order>;
    cancel(id: string): Promise<Order>;
    addTracking(id: string, trackingNumber: string): Promise<Order>;
  };

  // ===== REVIEW =====
  reviews: {
    findByProductId(productId: string): Promise<Review[]>;
    findById(id: string): Promise<Review | null>;
    create(data: InsertReview): Promise<Review>;
    incrementHelpful(id: string): Promise<Review>;
    updateProductRating(productId: string): Promise<void>;
  };

  // ===== WISHLIST =====
  wishlists: {
    findByUserId(userId: string): Promise<Wishlist | null>;
    getWishlistWithProducts(userId: string): Promise<{
      wishlist: Wishlist;
      products: Product[];
    } | null>;
    createWishlist(userId: string): Promise<Wishlist>;
    addProduct(userId: string, productId: string): Promise<WishlistItem>;
    removeProduct(userId: string, productId: string): Promise<void>;
    clearWishlist(userId: string): Promise<void>;
  };

  // ===== NOTIFICATION =====
  notifications: {
    findByUserId(userId: string, unreadOnly?: boolean): Promise<Notification[]>;
    findById(id: string): Promise<Notification | null>;
    create(data: InsertNotification): Promise<Notification>;
    markAsRead(id: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<void>;
    delete(id: string): Promise<void>;
    getUnreadCount(userId: string): Promise<number>;
  };
}
