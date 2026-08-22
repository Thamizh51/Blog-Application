import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import { Post } from "./schema.mjs";

const router = express.Router();

// Get current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(
      null,
      path.join(__dirname, "../Blog/public/Assets")
    );
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


// GET all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();

    res.json(posts);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// CREATE post
router.post("/create", upload.single("image"), async (req, res) => {
    try {
      const { user_id, title, content } = req.body;
  
      if (!req.file) {
        return res.status(400).json({
          message: "Image is required",
        });
      }
  
      const post = await Post.create({
        user_id,
        title,
        content,
        image_path: `Assets/${req.file.filename}`,
      });
  
      res.status(201).json(post);
  
    } catch (error) {
      console.error("Create post error:", error);
  
      res.status(500).json({
        message: error.message,
      });
    }
  });

export default router;