import { type User, type InsertUser, type Order, type InsertOrder, type MenuItem, type InsertMenuItem, type Testimonial, type InsertTestimonial } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  
  // Menu methods
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  
  // Testimonial methods
  getTestimonials(): Promise<Testimonial[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private orders: Map<string, Order>;
  private menuItems: Map<string, MenuItem>;
  private testimonials: Map<string, Testimonial>;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
    this.menuItems = new Map();
    this.testimonials = new Map();
    
    // Initialize with sample menu items
    this.initializeMenuItems();
    this.initializeTestimonials();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Order methods
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      status: insertOrder.status || "pending",
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  // Menu methods
  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.category === category
    );
  }

  // Testimonial methods
  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  private initializeMenuItems() {
    const items: MenuItem[] = [
      {
        id: "1",
        name: "Famous Bun Maska",
        description: "Our legendary soft buns with fresh butter and homemade jam. A Jalandhar favorite!",
        price: "80",
        category: "snacks",
        imageUrl: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        available: 1
      },
      {
        id: "2",
        name: "Rich Chocolate Cake",
        description: "Decadent layers of chocolate sponge with rich ganache",
        price: "800",
        category: "cakes",
        imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        available: 1
      },
      {
        id: "3",
        name: "French Pastries",
        description: "Delicate layers of flavor in every bite. Made fresh daily by our master bakers.",
        price: "200",
        category: "cookies",
        imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        available: 1
      },
      {
        id: "4",
        name: "Artisan Breads",
        description: "From classic white to multigrain, our breads are baked with traditional techniques.",
        price: "90",
        category: "breads",
        imageUrl: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        available: 1
      },
      {
        id: "5",
        name: "Custom Cakes",
        description: "Celebrate your special moments with our beautifully crafted custom cakes.",
        price: "1200",
        category: "cakes",
        imageUrl: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        available: 1
      },
      {
        id: "6",
        name: "Assorted Cookies",
        description: "Freshly baked variety pack with chocolate chip, oatmeal, and butter cookies",
        price: "400",
        category: "cookies",
        imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        available: 1
      }
    ];

    items.forEach(item => this.menuItems.set(item.id, item));
  }

  private initializeTestimonials() {
    const testimonials: Testimonial[] = [
      {
        id: "1",
        name: "Atul Kumar",
        review: "Kaypee Bakery's Bun Maska is simply the best in Jalandhar! Fresh, soft, and perfectly buttered. A childhood favorite that never disappoints.",
        rating: 5,
        createdAt: new Date()
      },
      {
        id: "2",
        name: "Priya Sharma",
        review: "Excellent quality cakes and pastries! The staff is friendly and the hygiene standards are top-notch. Highly recommend for all celebrations.",
        rating: 5,
        createdAt: new Date()
      },
      {
        id: "3",
        name: "Rajesh Singh",
        review: "An old and famous bakery with incredible variety. Their custom cakes are beautiful and delicious. Been coming here for years!",
        rating: 4,
        createdAt: new Date()
      }
    ];

    testimonials.forEach(testimonial => this.testimonials.set(testimonial.id, testimonial));
  }
}

export const storage = new MemStorage();
