import express from "express";
import {
  addComment,
  deleteComment,
  editComment,
  getAllComment,
} from "../controllers/comment.js";
const router = express.Router();

// add comment;
router.post("/comment/:postId", addComment);

// edit comment;
router.put("/editcomment/:postId", editComment);

// delete comment
router.delete("/deletecomment/:commentId", deleteComment);

// getallcomment
router.get("/getallcomment/:postId", getAllComment);

export default router;
