import type { Express } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { 
  users, products, categories, sellers, carts, cartItems,
  orders, orderItems, reviews, wishlists, wishlistItems,
  notifications, addresses, paymentMethods
} from "../shared/dbSchema";
import { eq, and, desc, ilike, gte, lte, sql } from "drizzle-orm";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production";

// Middleware to verify JWT token
function authenticateToken(req: any, res: any, next: any) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

export function registerRoutes(app: Express): Server {
  // ==================== AUTH ROUTES ====================
  
  // Login
  app.post("/api/token/", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const [user] = await db.select().from(users).where(eq(users.email, email));
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const access = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
      const refresh = jwt.sign({ id: user.id }, JWT_REFRESH_SECRET, { expiresIn: '7d' });

      res.json({ access, refresh });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Refresh token
  app.post("/api/token/refresh/", async (req, res) => {
    try {
      const { refresh } = req.body;
      
      jwt.verify(refresh, JWT_REFRESH_SECRET, (err: any, decoded: any) => {
        if (err) return res.status(403).json({ message: 'Invalid refresh token' });
        
        const access = jwt.sign({ id: decoded.id }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ access });
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Register
  app.post("/api/auth/register/", async (req, res) => {
    try {
      const { email, password, first_name, last_name, phone } = req.body;
      
      // Check if user already exists
      const [existingUser] = await db.select().from(users).where(eq(users.email, email));
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      
      const [newUser] = await db.insert(users).values({
        email,
        password: hashedPassword,
        firstName: first_name,
        lastName: last_name,
        phone,
      }).returning();

      const access = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '1h' });
      const refresh = jwt.sign({ id: newUser.id }, JWT_REFRESH_SECRET, { expiresIn: '7d' });

      const { password: _, ...userWithoutPassword } = newUser;
      res.json({ access, refresh, user: userWithoutPassword });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get current user
  app.get("/api/auth/me/", authenticateToken, async (req: any, res) => {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, req.user.id));
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update profile
  app.patch("/api/auth/me/", authenticateToken, async (req: any, res) => {
    try {
      const [updated] = await db.update(users)
        .set(req.body)
        .where(eq(users.id, req.user.id))
        .returning();
      
      const { password, ...userWithoutPassword } = updated;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== PRODUCTS ROUTES ====================
  
  // Get all products with filters
  app.get("/api/products/", async (req, res) => {
    try {
      const { category, search, min_price, max_price, page = '1', limit = '20' } = req.query;
      
      let query = db.select().from(products).$dynamic();
      
      const conditions = [];
      
      if (category) {
        conditions.push(eq(products.categoryId, category as string));
      }
      if (search) {
        conditions.push(ilike(products.name, `%${search}%`));
      }
      if (min_price) {
        conditions.push(gte(products.price, parseFloat(min_price as string)));
      }
      if (max_price) {
        conditions.push(lte(products.price, parseFloat(max_price as string)));
      }

      if (conditions.length > 0) {
        query = query.where(and(...conditions));
      }

      const results = await query.limit(parseInt(limit as string)).offset((parseInt(page as string) - 1) * parseInt(limit as string));
      
      const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(products);
      
      res.json({ results, count });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get product by ID
  app.get("/api/products/:id/", async (req, res) => {
    try {
      const [product] = await db.select().from(products).where(eq(products.id, req.params.id));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get product by slug
  app.get("/api/products/slug/:slug/", async (req, res) => {
    try {
      const [product] = await db.select().from(products).where(eq(products.slug, req.params.slug));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Search products
  app.get("/api/products/search/", async (req, res) => {
    try {
      const { q } = req.query;
      const results = await db.select().from(products)
        .where(ilike(products.name, `%${q}%`))
        .limit(10);
      res.json(results);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get recommended products
  app.get("/api/products/:id/recommended/", async (req, res) => {
    try {
      const [product] = await db.select().from(products).where(eq(products.id, req.params.id));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      const recommended = await db.select().from(products)
        .where(and(
          eq(products.categoryId, product.categoryId),
          sql`${products.id} != ${req.params.id}`
        ))
        .orderBy(desc(products.rating))
        .limit(4);
      
      res.json(recommended);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== CART ROUTES ====================
  
  // Get cart
  app.get("/api/cart/", authenticateToken, async (req: any, res) => {
    try {
      let [cart] = await db.select().from(carts).where(eq(carts.userId, req.user.id));
      
      if (!cart) {
        [cart] = await db.insert(carts).values({ userId: req.user.id }).returning();
      }

      const items = await db.select().from(cartItems)
        .where(eq(cartItems.cartId, cart.id));
      
      const itemsWithProducts = await Promise.all(items.map(async (item) => {
        const [product] = await db.select().from(products).where(eq(products.id, item.productId));
        return { ...item, product };
      }));

      const subtotal = itemsWithProducts.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const tax = subtotal * 0.1;
      const shipping = subtotal > 5000 ? 0 : 500;
      const total = subtotal + tax + shipping;

      res.json({ items: itemsWithProducts, subtotal, tax, shipping, total });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Add item to cart
  app.post("/api/cart/items/", authenticateToken, async (req: any, res) => {
    try {
      const { product_id, quantity, variant } = req.body;
      
      let [cart] = await db.select().from(carts).where(eq(carts.userId, req.user.id));
      if (!cart) {
        [cart] = await db.insert(carts).values({ userId: req.user.id }).returning();
      }

      // Check if item already exists in cart
      const [existingItem] = await db.select().from(cartItems)
        .where(and(
          eq(cartItems.cartId, cart.id),
          eq(cartItems.productId, product_id)
        ));

      if (existingItem) {
        const [updated] = await db.update(cartItems)
          .set({ quantity: existingItem.quantity + quantity })
          .where(eq(cartItems.id, existingItem.id))
          .returning();
        return res.json(updated);
      }

      const [newItem] = await db.insert(cartItems).values({
        cartId: cart.id,
        productId: product_id,
        quantity,
        selectedVariant: variant
      }).returning();

      res.json(newItem);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update cart item
  app.patch("/api/cart/items/:id/", authenticateToken, async (req: any, res) => {
    try {
      const { quantity } = req.body;
      
      const [updated] = await db.update(cartItems)
        .set({ quantity })
        .where(eq(cartItems.id, req.params.id))
        .returning();
      
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Remove cart item
  app.delete("/api/cart/items/:id/", authenticateToken, async (req: any, res) => {
    try {
      await db.delete(cartItems).where(eq(cartItems.id, req.params.id));
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Clear cart
  app.delete("/api/cart/clear/", authenticateToken, async (req: any, res) => {
    try {
      const [cart] = await db.select().from(carts).where(eq(carts.userId, req.user.id));
      if (cart) {
        await db.delete(cartItems).where(eq(cartItems.cartId, cart.id));
      }
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== ORDERS ROUTES ====================
  
  // Get all orders
  app.get("/api/orders/", authenticateToken, async (req: any, res) => {
    try {
      const results = await db.select().from(orders)
        .where(eq(orders.userId, req.user.id))
        .orderBy(desc(orders.createdAt));
      
      res.json({ results, count: results.length });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get order by ID
  app.get("/api/orders/:id/", authenticateToken, async (req: any, res) => {
    try {
      const [order] = await db.select().from(orders).where(eq(orders.id, req.params.id));
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create order
  app.post("/api/orders/", authenticateToken, async (req: any, res) => {
    try {
      const { shipping_address_id, payment_method_id, notes } = req.body;
      
      // Get cart items
      const [cart] = await db.select().from(carts).where(eq(carts.userId, req.user.id));
      if (!cart) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      const items = await db.select().from(cartItems).where(eq(cartItems.cartId, cart.id));
      if (items.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      // Calculate totals
      const itemsWithProducts = await Promise.all(items.map(async (item) => {
        const [product] = await db.select().from(products).where(eq(products.id, item.productId));
        return { ...item, product };
      }));

      const subtotal = itemsWithProducts.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const tax = subtotal * 0.1;
      const shipping = subtotal > 5000 ? 0 : 500;
      const total = subtotal + tax + shipping;

      // Create order
      const orderNumber = `KMB-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
      
      const [newOrder] = await db.insert(orders).values({
        orderNumber,
        userId: req.user.id,
        subtotal,
        tax,
        shipping,
        total,
        status: 'pending',
        paymentMethodId: payment_method_id,
        shippingAddressId: shipping_address_id,
        notes
      }).returning();

      // Create order items and update stock
      await Promise.all(itemsWithProducts.map(async (item) => {
        await db.insert(orderItems).values({
          orderId: newOrder.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
          selectedVariant: item.selectedVariant
        });

        // Update stock
        await db.update(products)
          .set({ stock: sql`${products.stock} - ${item.quantity}` })
          .where(eq(products.id, item.productId));
      }));

      // Clear cart
      await db.delete(cartItems).where(eq(cartItems.cartId, cart.id));

      res.json(newOrder);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Cancel order
  app.post("/api/orders/:id/cancel/", authenticateToken, async (req: any, res) => {
    try {
      const [order] = await db.update(orders)
        .set({ status: 'cancelled' })
        .where(eq(orders.id, req.params.id))
        .returning();
      
      // Restore stock
      const items = await db.select().from(orderItems).where(eq(orderItems.orderId, req.params.id));
      await Promise.all(items.map(async (item) => {
        await db.update(products)
          .set({ stock: sql`${products.stock} + ${item.quantity}` })
          .where(eq(products.id, item.productId));
      }));

      res.json(order);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== REVIEWS ROUTES ====================
  
  // Get reviews for product
  app.get("/api/products/:id/reviews/", async (req, res) => {
    try {
      const results = await db.select().from(reviews)
        .where(eq(reviews.productId, req.params.id))
        .orderBy(desc(reviews.createdAt));
      
      const [{ avgRating }] = await db.select({
        avgRating: sql<number>`avg(${reviews.rating})::numeric(3,1)`
      }).from(reviews).where(eq(reviews.productId, req.params.id));

      res.json({ results, count: results.length, avg_rating: avgRating || 0 });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create review
  app.post("/api/products/:id/reviews/", authenticateToken, async (req: any, res) => {
    try {
      const { rating, comment } = req.body;
      
      const [review] = await db.insert(reviews).values({
        productId: req.params.id,
        userId: req.user.id,
        rating,
        comment
      }).returning();

      // Update product rating
      const [{ avgRating, count }] = await db.select({
        avgRating: sql<number>`avg(${reviews.rating})::numeric(3,1)`,
        count: sql<number>`count(*)::int`
      }).from(reviews).where(eq(reviews.productId, req.params.id));

      await db.update(products)
        .set({ rating: avgRating, reviewCount: count })
        .where(eq(products.id, req.params.id));

      res.json(review);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Mark review as helpful
  app.post("/api/reviews/:id/helpful/", authenticateToken, async (req: any, res) => {
    try {
      const [review] = await db.update(reviews)
        .set({ helpfulCount: sql`${reviews.helpfulCount} + 1` })
        .where(eq(reviews.id, req.params.id))
        .returning();
      
      res.json({ helpful_count: review.helpfulCount });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== WISHLIST ROUTES ====================
  
  // Get wishlist
  app.get("/api/wishlist/", authenticateToken, async (req: any, res) => {
    try {
      let [wishlist] = await db.select().from(wishlists).where(eq(wishlists.userId, req.user.id));
      
      if (!wishlist) {
        [wishlist] = await db.insert(wishlists).values({ userId: req.user.id }).returning();
      }

      const items = await db.select().from(wishlistItems)
        .where(eq(wishlistItems.wishlistId, wishlist.id));
      
      const productsList = await Promise.all(items.map(async (item) => {
        const [product] = await db.select().from(products).where(eq(products.id, item.productId));
        return product;
      }));

      res.json({ id: wishlist.id, user_id: wishlist.userId, products: productsList });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Add product to wishlist
  app.post("/api/wishlist/products/", authenticateToken, async (req: any, res) => {
    try {
      const { product_id } = req.body;
      
      let [wishlist] = await db.select().from(wishlists).where(eq(wishlists.userId, req.user.id));
      if (!wishlist) {
        [wishlist] = await db.insert(wishlists).values({ userId: req.user.id }).returning();
      }

      await db.insert(wishlistItems).values({
        wishlistId: wishlist.id,
        productId: product_id
      });

      const items = await db.select().from(wishlistItems)
        .where(eq(wishlistItems.wishlistId, wishlist.id));
      
      const productsList = await Promise.all(items.map(async (item) => {
        const [product] = await db.select().from(products).where(eq(products.id, item.productId));
        return product;
      }));

      res.json({ id: wishlist.id, user_id: wishlist.userId, products: productsList });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Remove product from wishlist
  app.delete("/api/wishlist/products/:id/", authenticateToken, async (req: any, res) => {
    try {
      const [wishlist] = await db.select().from(wishlists).where(eq(wishlists.userId, req.user.id));
      if (wishlist) {
        await db.delete(wishlistItems).where(and(
          eq(wishlistItems.wishlistId, wishlist.id),
          eq(wishlistItems.productId, req.params.id)
        ));
      }
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Clear wishlist
  app.delete("/api/wishlist/clear/", authenticateToken, async (req: any, res) => {
    try {
      const [wishlist] = await db.select().from(wishlists).where(eq(wishlists.userId, req.user.id));
      if (wishlist) {
        await db.delete(wishlistItems).where(eq(wishlistItems.wishlistId, wishlist.id));
      }
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ==================== NOTIFICATIONS ROUTES ====================
  
  // Get notifications
  app.get("/api/notifications/", authenticateToken, async (req: any, res) => {
    try {
      const { unread } = req.query;
      
      let query = db.select().from(notifications).where(eq(notifications.userId, req.user.id)).$dynamic();
      
      if (unread === 'true') {
        query = query.where(and(eq(notifications.userId, req.user.id), eq(notifications.read, false)));
      }

      const results = await query.orderBy(desc(notifications.createdAt));
      
      res.json({ results, count: results.length });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Mark notification as read
  app.patch("/api/notifications/:id/", authenticateToken, async (req: any, res) => {
    try {
      const [notification] = await db.update(notifications)
        .set({ read: true })
        .where(eq(notifications.id, req.params.id))
        .returning();
      
      res.json(notification);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Mark all notifications as read
  app.post("/api/notifications/mark-all-read/", authenticateToken, async (req: any, res) => {
    try {
      await db.update(notifications)
        .set({ read: true })
        .where(eq(notifications.userId, req.user.id));
      
      res.json({ message: "All notifications marked as read" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Delete notification
  app.delete("/api/notifications/:id/", authenticateToken, async (req: any, res) => {
    try {
      await db.delete(notifications).where(eq(notifications.id, req.params.id));
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get unread count
  app.get("/api/notifications/unread-count/", authenticateToken, async (req: any, res) => {
    try {
      const [{ count }] = await db.select({ count: sql<number>`count(*)::int` })
        .from(notifications)
        .where(and(
          eq(notifications.userId, req.user.id),
          eq(notifications.read, false)
        ));
      
      res.json({ count });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
