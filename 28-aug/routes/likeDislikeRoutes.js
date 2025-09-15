import express from "express";
import { likeDislikePost } from "../controllers/likeDislike.js";
const router = express.Router();

// likeand dislike
router.post("/like-dislike/:postId", likeDislikePost);

export default router;
