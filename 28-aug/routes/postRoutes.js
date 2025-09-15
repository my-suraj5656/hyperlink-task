import express from "express";
import {
  createPost,
  deletePostById,
  getAllUserPost,
  getMyPost,
  getSingleUserPostById,
  updatePost,
} from "../controllers/postController.js";
const router = express.Router();

const Protect = () => {
  return true;
};

// createpost
router.post("/createpost", createPost);

// updatepostbyid
router.put("/updatepostbyid/:id", updatePost);

// deletepostbyid;
router.delete("/deletepostbyid/:id", deletePostById);

// getalluserpostlist with pagination
router.get("/getalluserpostpagination", getAllUserPost);

// getsinglepost with pagination
router.get("/getsinglepost/:id", getSingleUserPostById);

// getmypost if logged in
router.get("/getmypost", Protect, getMyPost);

export default router;
