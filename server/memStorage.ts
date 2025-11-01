import { IStorage } from "./storage";
import { OrderStatus } from "../shared/schema";
import type {
  User, InsertUser,
  Product, InsertProduct,
  Category, InsertCategory,
  Seller, InsertSeller,
  Cart, CartItem, InsertCartItem,
  Order, OrderItem, InsertOrder, InsertOrderItem,
  Review, InsertReview,
  Wishlist, WishlistItem, InsertWishlistItem,
  Notification, InsertNotification,
  Address, InsertAddress,
  PaymentMethod, InsertPaymentMethod,
} from "../shared/schema";

// Helper function to generate unique IDs
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Helper function to calculate product rating
function calculateProductRating(reviews: Review[], productId: string): { rating: number; count: number } {
  const productReviews = reviews.filter(r => r.product_id === productId);
  if (productReviews.length === 0) return { rating: 0, count: 0 };
  const total = productReviews.reduce((sum, r) => sum + r.rating, 0);
  return {
    rating: Math.round((total / productReviews.length) * 10) / 10,
    count: productReviews.length
  };
}

export class MemStorage implements IStorage {
  private _users: Map<string, User> = new Map();
  private _categories: Map<string, Category> = new Map();
  private _sellers: Map<string, Seller> = new Map();
  private _products: Map<string, Product> = new Map();
  private _addresses: Map<string, Address> = new Map();
  private _paymentMethods: Map<string, PaymentMethod> = new Map();
  private _carts: Map<string, Cart> = new Map();
  private _cartItems: Map<string, CartItem> = new Map();
  private _orders: Map<string, Order> = new Map();
  private _orderItems: Map<string, OrderItem> = new Map();
  private _reviews: Map<string, Review> = new Map();
  private _wishlists: Map<string, Wishlist> = new Map();
  private _wishlistItems: Map<string, WishlistItem> = new Map();
  private _notifications: Map<string, Notification> = new Map();

  constructor() {
    this.initializeDemoData();
  }

  // ==================== USERS ====================
  users = {
    create: async (data: InsertUser): Promise<User> => {
      const id = generateId();
      const user: User = {
        ...data,
        id,
        created_at: new Date().toISOString(),
      };
      this._users.set(id, user);
      return user;
    },

    findById: async (id: string): Promise<User | null> => {
      return this._users.get(id) || null;
    },

    findByEmail: async (email: string): Promise<User | null> => {
      return Array.from(this._users.values()).find(u => u.email === email) || null;
    },

    update: async (id: string, data: Partial<User>): Promise<User> => {
      const user = this._users.get(id);
      if (!user) throw new Error("User not found");
      const updated = { ...user, ...data };
      this._users.set(id, updated);
      return updated;
    },

    delete: async (id: string): Promise<void> => {
      this._users.delete(id);
    },
  };

  // ==================== CATEGORIES ====================
  categories = {
    getAll: async (): Promise<Category[]> => {
      return Array.from(this._categories.values());
    },

    findById: async (id: string): Promise<Category | null> => {
      return this._categories.get(id) || null;
    },

    findBySlug: async (slug: string): Promise<Category | null> => {
      return Array.from(this._categories.values()).find(c => c.slug === slug) || null;
    },

    create: async (data: InsertCategory): Promise<Category> => {
      const id = generateId();
      const category: Category = { ...data, id };
      this._categories.set(id, category);
      return category;
    },
  };

  // ==================== SELLERS ====================
  sellers = {
    getAll: async (): Promise<Seller[]> => {
      return Array.from(this._sellers.values());
    },

    findById: async (id: string): Promise<Seller | null> => {
      return this._sellers.get(id) || null;
    },

    create: async (data: InsertSeller): Promise<Seller> => {
      const id = generateId();
      const seller: Seller = { ...data, id };
      this._sellers.set(id, seller);
      return seller;
    },
  };

  // ==================== PRODUCTS ====================
  products = {
    getAll: async (filters?: {
      category?: string;
      search?: string;
      minPrice?: number;
      maxPrice?: number;
      sellerId?: string;
    }): Promise<Product[]> => {
      let products = Array.from(this._products.values());

      if (filters?.category) {
        products = products.filter(p => p.category_id === filters.category);
      }
      if (filters?.search) {
        const query = filters.search.toLowerCase();
        products = products.filter(p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
        );
      }
      if (filters?.minPrice !== undefined) {
        products = products.filter(p => p.price >= filters.minPrice!);
      }
      if (filters?.maxPrice !== undefined) {
        products = products.filter(p => p.price <= filters.maxPrice!);
      }
      if (filters?.sellerId) {
        products = products.filter(p => p.seller_id === filters.sellerId);
      }

      return products;
    },

    findById: async (id: string): Promise<Product | null> => {
      return this._products.get(id) || null;
    },

    findBySlug: async (slug: string): Promise<Product | null> => {
      return Array.from(this._products.values()).find(p => p.slug === slug) || null;
    },

    search: async (query: string): Promise<Product[]> => {
      const searchQuery = query.toLowerCase();
      return Array.from(this._products.values()).filter(p =>
        p.name.toLowerCase().includes(searchQuery) ||
        p.description.toLowerCase().includes(searchQuery)
      );
    },

    getRecommended: async (productId: string, limit = 4): Promise<Product[]> => {
      const product = this._products.get(productId);
      if (!product) return [];

      const sameCategoryProducts = Array.from(this._products.values())
        .filter(p => p.id !== productId && p.category_id === product.category_id)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);

      return sameCategoryProducts;
    },

    create: async (data: InsertProduct): Promise<Product> => {
      const id = generateId();
      const product: Product = {
        ...data,
        id,
        rating: 0,
        review_count: 0,
        created_at: new Date().toISOString(),
      };
      this._products.set(id, product);
      return product;
    },

    update: async (id: string, data: Partial<Product>): Promise<Product> => {
      const product = this._products.get(id);
      if (!product) throw new Error("Product not found");
      const updated = { ...product, ...data };
      this._products.set(id, updated);
      return updated;
    },

    updateStock: async (id: string, quantity: number): Promise<void> => {
      const product = this._products.get(id);
      if (!product) throw new Error("Product not found");
      product.stock += quantity;
      this._products.set(id, product);
    },
  };

  // ==================== ADDRESSES ====================
  addresses = {
    findByUserId: async (userId: string): Promise<Address[]> => {
      return Array.from(this._addresses.values()).filter(a => a.user_id === userId);
    },

    findById: async (id: string): Promise<Address | null> => {
      return this._addresses.get(id) || null;
    },

    create: async (data: InsertAddress): Promise<Address> => {
      const id = generateId();
      
      // If this is the first address or is_default is true, make it default
      if (data.is_default) {
        // Unset other defaults for this user
        Array.from(this._addresses.values())
          .filter(a => a.user_id === data.user_id && a.is_default)
          .forEach(a => {
            a.is_default = false;
            this._addresses.set(a.id, a);
          });
      }

      const address: Address = { ...data, id };
      this._addresses.set(id, address);
      return address;
    },

    update: async (id: string, data: Partial<Address>): Promise<Address> => {
      const address = this._addresses.get(id);
      if (!address) throw new Error("Address not found");
      
      if (data.is_default) {
        // Unset other defaults for this user
        Array.from(this._addresses.values())
          .filter(a => a.user_id === address.user_id && a.is_default && a.id !== id)
          .forEach(a => {
            a.is_default = false;
            this._addresses.set(a.id, a);
          });
      }

      const updated = { ...address, ...data };
      this._addresses.set(id, updated);
      return updated;
    },

    delete: async (id: string): Promise<void> => {
      this._addresses.delete(id);
    },

    setDefault: async (userId: string, addressId: string): Promise<void> => {
      // Unset all defaults for this user
      Array.from(this._addresses.values())
        .filter(a => a.user_id === userId)
        .forEach(a => {
          a.is_default = a.id === addressId;
          this._addresses.set(a.id, a);
        });
    },
  };

  // ==================== PAYMENT METHODS ====================
  paymentMethods = {
    findByUserId: async (userId: string): Promise<PaymentMethod[]> => {
      return Array.from(this._paymentMethods.values()).filter(pm => pm.user_id === userId);
    },

    findById: async (id: string): Promise<PaymentMethod | null> => {
      return this._paymentMethods.get(id) || null;
    },

    create: async (data: InsertPaymentMethod): Promise<PaymentMethod> => {
      const id = generateId();
      
      if (data.is_default) {
        // Unset other defaults for this user
        Array.from(this._paymentMethods.values())
          .filter(pm => pm.user_id === data.user_id && pm.is_default)
          .forEach(pm => {
            pm.is_default = false;
            this._paymentMethods.set(pm.id, pm);
          });
      }

      const paymentMethod: PaymentMethod = { ...data, id };
      this._paymentMethods.set(id, paymentMethod);
      return paymentMethod;
    },

    delete: async (id: string): Promise<void> => {
      this._paymentMethods.delete(id);
    },

    setDefault: async (userId: string, paymentMethodId: string): Promise<void> => {
      Array.from(this._paymentMethods.values())
        .filter(pm => pm.user_id === userId)
        .forEach(pm => {
          pm.is_default = pm.id === paymentMethodId;
          this._paymentMethods.set(pm.id, pm);
        });
    },
  };

  // ==================== CARTS ====================
  carts = {
    findByUserId: async (userId: string): Promise<Cart | null> => {
      return Array.from(this._carts.values()).find(c => c.user_id === userId) || null;
    },

    getCartWithItems: async (userId: string) => {
      const cart = await this.carts.findByUserId(userId);
      if (!cart) return null;

      const items = Array.from(this._cartItems.values())
        .filter(item => item.cart_id === cart.id)
        .map(item => {
          const product = this._products.get(item.product_id);
          if (!product) throw new Error(`Product ${item.product_id} not found`);
          return { ...item, product };
        });

      const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const tax = subtotal * 0.1; // 10% tax
      const shipping = subtotal > 5000 ? 0 : 500; // Free shipping over 5000 FCFA
      const total = subtotal + tax + shipping;

      return { cart, items, subtotal, tax, shipping, total };
    },

    createCart: async (userId: string): Promise<Cart> => {
      const id = generateId();
      const cart: Cart = { id, user_id: userId };
      this._carts.set(id, cart);
      return cart;
    },

    addItem: async (userId: string, data: InsertCartItem): Promise<CartItem> => {
      let cart = await this.carts.findByUserId(userId);
      if (!cart) {
        cart = await this.carts.createCart(userId);
      }

      // Check if item already exists
      const existingItem = Array.from(this._cartItems.values()).find(
        item => item.cart_id === cart!.id && item.product_id === data.product_id
      );

      if (existingItem) {
        existingItem.quantity += data.quantity;
        this._cartItems.set(existingItem.id, existingItem);
        return existingItem;
      }

      const id = generateId();
      const cartItem: CartItem = {
        ...data,
        id,
        cart_id: cart.id,
      };
      this._cartItems.set(id, cartItem);
      return cartItem;
    },

    updateItem: async (itemId: string, quantity: number): Promise<CartItem> => {
      const item = this._cartItems.get(itemId);
      if (!item) throw new Error("Cart item not found");
      item.quantity = quantity;
      this._cartItems.set(itemId, item);
      return item;
    },

    removeItem: async (itemId: string): Promise<void> => {
      this._cartItems.delete(itemId);
    },

    clearCart: async (userId: string): Promise<void> => {
      const cart = await this.carts.findByUserId(userId);
      if (!cart) return;

      // Remove all items for this cart
      Array.from(this._cartItems.entries()).forEach(([key, item]) => {
        if (item.cart_id === cart.id) {
          this._cartItems.delete(key);
        }
      });
    },

    findItemById: async (itemId: string): Promise<CartItem | null> => {
      return this._cartItems.get(itemId) || null;
    },
  };

  // ==================== ORDERS ====================
  orders = {
    findByUserId: async (userId: string): Promise<Order[]> => {
      return Array.from(this._orders.values())
        .filter(o => o.user_id === userId)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    findById: async (id: string): Promise<Order | null> => {
      return this._orders.get(id) || null;
    },

    getOrderWithItems: async (orderId: string) => {
      const order = this._orders.get(orderId);
      if (!order) return null;

      const items = Array.from(this._orderItems.values())
        .filter(item => item.order_id === orderId)
        .map(item => {
          const product = this._products.get(item.product_id);
          if (!product) throw new Error(`Product ${item.product_id} not found`);
          return { ...item, product };
        });

      return { order, items };
    },

    create: async (data: InsertOrder, items: InsertOrderItem[]): Promise<Order> => {
      const id = generateId();
      const orderNumber = `KMB-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
      
      const order: Order = {
        ...data,
        id,
        order_number: orderNumber,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      this._orders.set(id, order);

      // Create order items
      items.forEach(itemData => {
        const itemId = generateId();
        const orderItem: OrderItem = {
          ...itemData,
          id: itemId,
          order_id: id,
        };
        this._orderItems.set(itemId, orderItem);

        // Update product stock
        const product = this._products.get(itemData.product_id);
        if (product) {
          product.stock -= itemData.quantity;
          this._products.set(product.id, product);
        }
      });

      return order;
    },

    updateStatus: async (id: string, status: OrderStatus): Promise<Order> => {
      const order = this._orders.get(id);
      if (!order) throw new Error("Order not found");
      order.status = status;
      order.updated_at = new Date().toISOString();
      this._orders.set(id, order);
      return order;
    },

    cancel: async (id: string): Promise<Order> => {
      const order = this._orders.get(id);
      if (!order) throw new Error("Order not found");
      
      // Restore stock for all items
      const orderItems = Array.from(this._orderItems.values()).filter(item => item.order_id === id);
      orderItems.forEach(item => {
        const product = this._products.get(item.product_id);
        if (product) {
          product.stock += item.quantity;
          this._products.set(product.id, product);
        }
      });

      order.status = OrderStatus.CANCELLED;
      order.updated_at = new Date().toISOString();
      this._orders.set(id, order);
      return order;
    },

    addTracking: async (id: string, trackingNumber: string): Promise<Order> => {
      const order = this._orders.get(id);
      if (!order) throw new Error("Order not found");
      order.tracking_number = trackingNumber;
      order.updated_at = new Date().toISOString();
      this._orders.set(id, order);
      return order;
    },
  };

  // ==================== REVIEWS ====================
  reviews = {
    findByProductId: async (productId: string): Promise<Review[]> => {
      return Array.from(this._reviews.values())
        .filter(r => r.product_id === productId)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    findById: async (id: string): Promise<Review | null> => {
      return this._reviews.get(id) || null;
    },

    create: async (data: InsertReview): Promise<Review> => {
      const id = generateId();
      const review: Review = {
        ...data,
        id,
        helpful_count: 0,
        created_at: new Date().toISOString(),
      };
      this._reviews.set(id, review);
      
      // Update product rating
      await this.reviews.updateProductRating(data.product_id);
      
      return review;
    },

    incrementHelpful: async (id: string): Promise<Review> => {
      const review = this._reviews.get(id);
      if (!review) throw new Error("Review not found");
      review.helpful_count++;
      this._reviews.set(id, review);
      return review;
    },

    updateProductRating: async (productId: string): Promise<void> => {
      const product = this._products.get(productId);
      if (!product) return;

      const { rating, count } = calculateProductRating(
        Array.from(this._reviews.values()),
        productId
      );
      
      product.rating = rating;
      product.review_count = count;
      this._products.set(productId, product);
    },
  };

  // ==================== WISHLISTS ====================
  wishlists = {
    findByUserId: async (userId: string): Promise<Wishlist | null> => {
      return Array.from(this._wishlists.values()).find(w => w.user_id === userId) || null;
    },

    getWishlistWithProducts: async (userId: string) => {
      const wishlist = await this.wishlists.findByUserId(userId);
      if (!wishlist) return null;

      const items = Array.from(this._wishlistItems.values())
        .filter(item => item.wishlist_id === wishlist.id);
      
      const products = items
        .map(item => this._products.get(item.product_id))
        .filter((p): p is Product => p !== undefined);

      return { wishlist, products };
    },

    createWishlist: async (userId: string): Promise<Wishlist> => {
      const id = generateId();
      const wishlist: Wishlist = { id, user_id: userId };
      this._wishlists.set(id, wishlist);
      return wishlist;
    },

    addProduct: async (userId: string, productId: string): Promise<WishlistItem> => {
      let wishlist = await this.wishlists.findByUserId(userId);
      if (!wishlist) {
        wishlist = await this.wishlists.createWishlist(userId);
      }

      // Check if product already in wishlist
      const existingItem = Array.from(this._wishlistItems.values()).find(
        item => item.wishlist_id === wishlist!.id && item.product_id === productId
      );
      if (existingItem) return existingItem;

      const id = generateId();
      const wishlistItem: WishlistItem = {
        id,
        wishlist_id: wishlist.id,
        product_id: productId,
        added_at: new Date().toISOString(),
      };
      this._wishlistItems.set(id, wishlistItem);
      return wishlistItem;
    },

    removeProduct: async (userId: string, productId: string): Promise<void> => {
      const wishlist = await this.wishlists.findByUserId(userId);
      if (!wishlist) return;

      Array.from(this._wishlistItems.entries()).forEach(([key, item]) => {
        if (item.wishlist_id === wishlist.id && item.product_id === productId) {
          this._wishlistItems.delete(key);
        }
      });
    },

    clearWishlist: async (userId: string): Promise<void> => {
      const wishlist = await this.wishlists.findByUserId(userId);
      if (!wishlist) return;

      Array.from(this._wishlistItems.entries()).forEach(([key, item]) => {
        if (item.wishlist_id === wishlist.id) {
          this._wishlistItems.delete(key);
        }
      });
    },
  };

  // ==================== NOTIFICATIONS ====================
  notifications = {
    findByUserId: async (userId: string, unreadOnly?: boolean): Promise<Notification[]> => {
      let notifs = Array.from(this._notifications.values())
        .filter(n => n.user_id === userId);
      
      if (unreadOnly) {
        notifs = notifs.filter(n => !n.read);
      }

      return notifs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    },

    findById: async (id: string): Promise<Notification | null> => {
      return this._notifications.get(id) || null;
    },

    create: async (data: InsertNotification): Promise<Notification> => {
      const id = generateId();
      const notification: Notification = {
        ...data,
        id,
        created_at: new Date().toISOString(),
      };
      this._notifications.set(id, notification);
      return notification;
    },

    markAsRead: async (id: string): Promise<Notification> => {
      const notification = this._notifications.get(id);
      if (!notification) throw new Error("Notification not found");
      notification.read = true;
      this._notifications.set(id, notification);
      return notification;
    },

    markAllAsRead: async (userId: string): Promise<void> => {
      Array.from(this._notifications.values())
        .filter(n => n.user_id === userId && !n.read)
        .forEach(n => {
          n.read = true;
          this._notifications.set(n.id, n);
        });
    },

    delete: async (id: string): Promise<void> => {
      this._notifications.delete(id);
    },

    getUnreadCount: async (userId: string): Promise<number> => {
      return Array.from(this._notifications.values())
        .filter(n => n.user_id === userId && !n.read)
        .length;
    },
  };

  // ==================== INITIALIZE DEMO DATA ====================
  private async initializeDemoData() {
    // This will be populated with realistic KOM-B e-commerce data
    // To be implemented in the next step
  }
}

export const storage = new MemStorage();
