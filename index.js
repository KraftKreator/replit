// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  albums;
  bandMembers;
  collaborations;
  backstageRecordings;
  bookingInquiries;
  constructor() {
    this.albums = /* @__PURE__ */ new Map();
    this.bandMembers = /* @__PURE__ */ new Map();
    this.collaborations = /* @__PURE__ */ new Map();
    this.backstageRecordings = /* @__PURE__ */ new Map();
    this.bookingInquiries = /* @__PURE__ */ new Map();
    this.seedData();
  }
  seedData() {
    const albumsData = [
      {
        title: "Irreal",
        year: 2024,
        description: "A journey through nocturnal soundscapes",
        coverImageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        bandcampUrl: "https://vandersinn.bandcamp.com/track/irreal"
      },
      {
        title: "Flowing with the Rivers",
        year: 2023,
        description: "Experimental echoes from the analog era",
        coverImageUrl: "https://pixabay.com/get/g316f648c7fa0f3d2c8ddc0d91c26ef34358bc64fc35ccaa26e5776d3bc58fa53ef76694b1a0beb53f859324a0e1a06641e4233b48e154d2d23383a56b99c13da_1280.jpg",
        bandcampUrl: "https://vandersinn.bandcamp.com/track/flowing-with-the-rivers"
      },
      {
        title: "Ocean Mind",
        year: 2023,
        description: "Raw recordings from late night sessions",
        coverImageUrl: "https://images.unsplash.com/photo-1619983081563-430f63602796?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        bandcampUrl: "https://vandersinn.bandcamp.com/track/ocean-mind"
      },
      {
        title: "Walk in Haze",
        year: 2022,
        description: "Captured on vintage tape machines",
        coverImageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        bandcampUrl: "https://vandersinn.bandcamp.com/track/walk-in-haze"
      },
      {
        title: "Introduction",
        year: 2022,
        description: "Atmospheric compositions and ambient textures",
        coverImageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        bandcampUrl: "https://vandersinn.bandcamp.com/track/introduction"
      }
    ];
    albumsData.forEach((album) => {
      const id = randomUUID();
      const fullAlbum = { ...album, id, createdAt: /* @__PURE__ */ new Date() };
      this.albums.set(id, fullAlbum);
    });
    const bandMembersData = [
      {
        name: "Alex Chen",
        role: "Guitar & Vocals",
        description: "Vintage tone craftsman",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        order: 1
      },
      {
        name: "Maya Rodriguez",
        role: "Synthesizers",
        description: "Analog sound architect",
        imageUrl: "https://images.unsplash.com/photo-1511376777868-611b54f68947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        order: 2
      },
      {
        name: "Jordan Kim",
        role: "Drums",
        description: "Rhythm foundation",
        imageUrl: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        order: 3
      },
      {
        name: "Sam Taylor",
        role: "Bass",
        description: "Low-end specialist",
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
        order: 4
      }
    ];
    bandMembersData.forEach((member) => {
      const id = randomUUID();
      const fullMember = { ...member, id };
      this.bandMembers.set(id, fullMember);
    });
    const collaborationsData = [
      {
        artist: "Luna Moss",
        project: "Ethereal Frequencies EP",
        description: "A haunting blend of electronic textures and organic instrumentation, recorded during midnight sessions.",
        year: 2024,
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        artist: "Ghost Circuits",
        project: "Analog Hearts Single",
        description: "Raw analog synthesis meets Van Der Sinn's signature recording techniques in this powerful collaboration.",
        year: 2023,
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        artist: "Velvet Dawn",
        project: "Twilight Sessions",
        description: "Jazz-influenced improvisations recorded live in our analog studio, capturing spontaneous magic.",
        year: 2023,
        imageUrl: "https://images.unsplash.com/photo-1511376777868-611b54f68947?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        artist: "Echo Chamber Collective",
        project: "Resonance Album",
        description: "An experimental album exploring the boundaries between electronic and acoustic sound design.",
        year: 2022,
        imageUrl: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      }
    ];
    collaborationsData.forEach((collaboration) => {
      const id = randomUUID();
      const fullCollaboration = { ...collaboration, id };
      this.collaborations.set(id, fullCollaboration);
    });
    const backstageRecordingsData = [
      {
        title: "Midnight Rehearsal",
        description: "Raw recording from late night practice session with experimental arrangements",
        year: 2024,
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        title: "Studio Outtakes",
        description: "Behind the scenes moments and alternative takes from recording sessions",
        year: 2024,
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        title: "Analog Experiments",
        description: "Spontaneous explorations with vintage equipment and tape loops",
        year: 2023,
        imageUrl: "https://images.unsplash.com/photo-1511376777868-611b54f68947?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        title: "Sound Check Sessions",
        description: "Pre-show warm-ups and equipment tests that turned into compositions",
        year: 2023,
        imageUrl: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        title: "Workshop Recordings",
        description: "Creative process documentation from songwriting workshops",
        year: 2022,
        imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        title: "Demo Vault",
        description: "Early versions and concept sketches of released tracks",
        year: 2022,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      }
    ];
    backstageRecordingsData.forEach((recording) => {
      const id = randomUUID();
      const fullRecording = { ...recording, id };
      this.backstageRecordings.set(id, fullRecording);
    });
  }
  // Albums
  async getAllAlbums() {
    return Array.from(this.albums.values()).sort((a, b) => b.year - a.year);
  }
  async getAlbum(id) {
    return this.albums.get(id);
  }
  async createAlbum(insertAlbum) {
    const id = randomUUID();
    const album = { ...insertAlbum, id, createdAt: /* @__PURE__ */ new Date() };
    this.albums.set(id, album);
    return album;
  }
  // Band Members
  async getAllBandMembers() {
    return Array.from(this.bandMembers.values()).sort((a, b) => a.order - b.order);
  }
  async createBandMember(insertBandMember) {
    const id = randomUUID();
    const bandMember = { ...insertBandMember, id };
    this.bandMembers.set(id, bandMember);
    return bandMember;
  }
  // Collaborations
  async getAllCollaborations() {
    return Array.from(this.collaborations.values()).sort((a, b) => b.year - a.year);
  }
  async createCollaboration(insertCollaboration) {
    const id = randomUUID();
    const collaboration = { ...insertCollaboration, id };
    this.collaborations.set(id, collaboration);
    return collaboration;
  }
  // Backstage Recordings
  async getAllBackstageRecordings() {
    return Array.from(this.backstageRecordings.values()).sort((a, b) => b.year - a.year);
  }
  async createBackstageRecording(insertBackstageRecording) {
    const id = randomUUID();
    const backstageRecording = { ...insertBackstageRecording, id };
    this.backstageRecordings.set(id, backstageRecording);
    return backstageRecording;
  }
  // Booking Inquiries
  async createBookingInquiry(insertBookingInquiry) {
    const id = randomUUID();
    const bookingInquiry = { ...insertBookingInquiry, id, createdAt: /* @__PURE__ */ new Date() };
    this.bookingInquiries.set(id, bookingInquiry);
    return bookingInquiry;
  }
  async getAllBookingInquiries() {
    return Array.from(this.bookingInquiries.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var albums = pgTable("albums", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  description: text("description").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  bandcampUrl: text("bandcamp_url"),
  createdAt: timestamp("created_at").defaultNow()
});
var bandMembers = pgTable("band_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  role: text("role").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  order: integer("order").notNull()
});
var collaborations = pgTable("collaborations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  artist: text("artist").notNull(),
  project: text("project").notNull(),
  description: text("description").notNull(),
  year: integer("year").notNull(),
  imageUrl: text("image_url").notNull()
});
var backstageRecordings = pgTable("backstage_recordings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  year: integer("year").notNull(),
  imageUrl: text("image_url").notNull()
});
var bookingInquiries = pgTable("booking_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  venue: text("venue").notNull(),
  date: text("date").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertAlbumSchema = createInsertSchema(albums).omit({
  id: true,
  createdAt: true
});
var insertBandMemberSchema = createInsertSchema(bandMembers).omit({
  id: true
});
var insertCollaborationSchema = createInsertSchema(collaborations).omit({
  id: true
});
var insertBackstageRecordingSchema = createInsertSchema(backstageRecordings).omit({
  id: true
});
var insertBookingInquirySchema = createInsertSchema(bookingInquiries).omit({
  id: true,
  createdAt: true
});

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/albums", async (req, res) => {
    try {
      const albums2 = await storage.getAllAlbums();
      res.json(albums2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch albums" });
    }
  });
  app2.get("/api/albums/:id", async (req, res) => {
    try {
      const album = await storage.getAlbum(req.params.id);
      if (!album) {
        return res.status(404).json({ message: "Album not found" });
      }
      res.json(album);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch album" });
    }
  });
  app2.get("/api/band-members", async (req, res) => {
    try {
      const bandMembers2 = await storage.getAllBandMembers();
      res.json(bandMembers2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch band members" });
    }
  });
  app2.get("/api/collaborations", async (req, res) => {
    try {
      const collaborations2 = await storage.getAllCollaborations();
      res.json(collaborations2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch collaborations" });
    }
  });
  app2.get("/api/backstage-recordings", async (req, res) => {
    try {
      const backstageRecordings2 = await storage.getAllBackstageRecordings();
      res.json(backstageRecordings2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch backstage recordings" });
    }
  });
  app2.post("/api/booking-inquiries", async (req, res) => {
    try {
      const validatedData = insertBookingInquirySchema.parse(req.body);
      const bookingInquiry = await storage.createBookingInquiry(validatedData);
      res.status(201).json(bookingInquiry);
    } catch (error) {
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ message: "Invalid booking inquiry data", errors: error });
      }
      res.status(500).json({ message: "Failed to create booking inquiry" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
