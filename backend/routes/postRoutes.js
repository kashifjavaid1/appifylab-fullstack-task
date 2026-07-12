import express from "express";
import { 
  createPost, 
  getFeed, 
  toggleLikePost, 
  addComment, 
  getPostComments, 
  toggleLikeComment 
} from "../controllers/postController.js";
import authMiddleware from "../middelware/authMiddelware.js";
import upload from "../middelware/upload.js";

const router = express.Router();

router.post("/create", authMiddleware, upload.single("image"), createPost);
router.get("/feed", authMiddleware, getFeed);
router.put("/:id/like", authMiddleware, toggleLikePost);

router.post("/:postId/comments", authMiddleware, addComment);
router.get("/:postId/comments", authMiddleware, getPostComments);
router.put("/comments/:commentId/like", authMiddleware, toggleLikeComment);

export default router;