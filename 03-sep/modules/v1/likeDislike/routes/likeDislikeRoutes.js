import express from "express";
import likeDislikeController from "../controllers/likeDislikeController.js";
const router = express.Router();

// likedislike
router.post("/:postId", likeDislikeController.reactToPost);

export default router;
