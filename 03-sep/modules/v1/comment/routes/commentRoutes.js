import express from "express"
import commentController from "../controllers/commentController.js"
const router = express.Router()

// add comment
router.post("/createcomment/:postId", commentController.createComment )


export default router