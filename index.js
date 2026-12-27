
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const app = express();

// CORS Configuration
const allowedOrigins = [
  "https://blog-portfolio-o8pw.vercel.app",
  "http://localhost:3000",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map(url => url.trim())
    .filter(Boolean),
];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

// Firebase Admin Setup
let serviceAccount;

try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  } else {
    serviceAccount = require("./serviceAccountKey.json");
  }

  if (!getApps().length) {
    initializeApp({
      credential: cert(serviceAccount),
    });
  }
} catch (error) {
  console.error("Firebase initialization failed:", error.message);
  process.exit(1);
}

// Admin Authentication
const verifyAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = await getAuth().verifyIdToken(token);

    if (
      decodedToken.email?.toLowerCase() !==
      "gkarthika117@gmail.com"
    ) {
      return res.status(403).json({
        message: "Admin access denied",
      });
    }

    next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid authentication token",
    });
  }
};

// MongoDB Schema
const blogSchema = new mongoose.Schema({
  newTitle: {
    type: String,
    required: true,
  },
  newContent: {
    type: String,
    required: true,
  },
  date: String,
  likes: {
    type: Number,
    default: 0,
  },
});

const Blog = mongoose.model("Blog", blogSchema);

// Health Check
app.get("/", (req, res) => {
  res.send("Blog Portfolio Backend is running!");
});

// Get All Blogs - Public
app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ _id: -1 });
    res.json(blogs);
  } catch (error) {
    console.error("Fetch blogs error:", error.message);
    res.status(500).json({ message: error.message });
  }
});

// Like Blog - Public
app.patch("/api/blogs/like/:id", async (req, res) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create Blog - Admin
app.post("/api/blogs", verifyAdmin, async (req, res) => {
  try {
    const { newTitle, newContent, date, likes } = req.body;

    if (!newTitle?.trim() || !newContent?.trim()) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const blog = new Blog({
      newTitle: newTitle.trim(),
      newContent: newContent.trim(),
      date: date || new Date().toLocaleDateString(),
      likes: likes ?? 0,
    });

    const newBlog = await blog.save();

    res.status(201).json(newBlog);
  } catch (error) {
    console.error("Create blog error:", error.message);
    res.status(400).json({ message: error.message });
  }
});

// Update Blog - Admin
app.put("/api/blogs/:id", verifyAdmin, async (req, res) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        newTitle: req.body.newTitle,
        newContent: req.body.newContent,
      },
      { new: true, runValidators: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Blog - Admin
app.delete("/api/blogs/:id", verifyAdmin, async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

    if (!deletedBlog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Atlas Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();