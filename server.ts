import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("realestate.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    location TEXT NOT NULL,
    type TEXT NOT NULL,
    bedrooms INTEGER,
    bathrooms INTEGER,
    area REAL,
    image_url TEXT,
    owner_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_SERVER_TIME,
    FOREIGN KEY (owner_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_SERVER_TIME
  );
`);

// Helper to get current time for SQLite
db.function('CURRENT_SERVER_TIME', () => new Date().toISOString());

const JWT_SECRET = process.env.JWT_SECRET || "calabash-secret-key-2024";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: "Forbidden" });
      req.user = user;
      next();
    });
  };

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    const { name, email, password } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const stmt = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
      const info = stmt.run(name, email, hashedPassword);
      res.status(201).json({ id: info.lastInsertRowid, name, email });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (!user) return res.status(400).json({ error: "User not found" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "24h" });
    res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "none" });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(401).json({ error: "Unauthorized" });
      res.json(user);
    });
  });

  // Property Routes
  app.get("/api/properties", (req, res) => {
    const properties = db.prepare("SELECT p.*, u.name as owner_name FROM properties p LEFT JOIN users u ON p.owner_id = u.id ORDER BY p.id DESC").all();
    res.json(properties);
  });

  app.post("/api/properties", authenticateToken, (req: any, res) => {
    const { title, description, price, location, type, bedrooms, bathrooms, area, image_url } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO properties (title, description, price, location, type, bedrooms, bathrooms, area, image_url, owner_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const info = stmt.run(title, description, price, location, type, bedrooms, bathrooms, area, image_url, req.user.id);
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Blog Routes
  app.get("/api/blog", (req, res) => {
    const posts = db.prepare("SELECT * FROM blog_posts ORDER BY id DESC").all();
    res.json(posts);
  });

  // Seed data if empty
  const userCount: any = db.prepare("SELECT COUNT(*) as count FROM users").get();
  if (userCount.count === 0) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run("Admin", "admin@calabash.com", hashedPassword, "admin");
    
    // Seed some properties
    const seedProperties = [
      { title: "Modern Villa in Aberdeen", description: "Beautiful 4 bedroom villa with ocean view.", price: 450000, location: "Aberdeen, Freetown", type: "House", bedrooms: 4, bathrooms: 3, area: 350, image_url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000" },
      { title: "Luxury Apartment at Hill Station", description: "Modern 2 bedroom apartment in a quiet area.", price: 120000, location: "Hill Station, Freetown", type: "Apartment", bedrooms: 2, bathrooms: 2, area: 120, image_url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000" },
      { title: "Commercial Space in Central Freetown", description: "Spacious office space in the heart of the city.", price: 2500, location: "Siaka Stevens St, Freetown", type: "Commercial", bedrooms: 0, bathrooms: 2, area: 200, image_url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" }
    ];

    const insertProp = db.prepare(`
      INSERT INTO properties (title, description, price, location, type, bedrooms, bathrooms, area, image_url, owner_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    seedProperties.forEach(p => insertProp.run(p.title, p.description, p.price, p.location, p.type, p.bedrooms, p.bathrooms, p.area, p.image_url));

    // Seed some blog posts
    const seedBlogs = [
      { title: "Real Estate Market Trends in Sierra Leone 2024", content: "The real estate market in Freetown is seeing a significant shift towards luxury apartments...", author: "Calabash Team", image_url: "https://images.unsplash.com/photo-1560514481-f740959fe3f0?auto=format&fit=crop&q=80&w=1000" },
      { title: "How to Choose Your First Home", content: "Buying your first home is a big step. Here are some tips to make it easier...", author: "John Doe", image_url: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=1000" }
    ];
    const insertBlog = db.prepare("INSERT INTO blog_posts (title, content, author, image_url) VALUES (?, ?, ?, ?)");
    seedBlogs.forEach(b => insertBlog.run(b.title, b.content, b.author, b.image_url));
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
