import express from "express";
import postController from "../controllers/postController.js";
const router = express.Router();

// create post
router.post("/createpost", postController.createPost);

// update post
router.put("/updatepost/:id", postController.updatepost);

// delete post
router.delete("/deletepost/:id", postController.deletePost);

// post with pagination
router.get("/getpostpagination", postController.getPostPagination);

// get other post with pagination
router.get("/getotherpostpagination/:id", postController.getOtherPostPagination);

export default router;
