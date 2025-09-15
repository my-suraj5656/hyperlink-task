import mongoose from "mongoose";

// comment schema
const commentSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    comment: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// likedislike schema
const likeDislikeSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    action: {
      type: String,
      enum: ["like", "dislike", "none"],
      default: "none",
    },
  },
  { timestamps: true }
);

likeDislikeSchema.index({ user_id: 1, post_id: 1 }, { unique: true });

// post-schema
const postSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mediaUrl: {
      type: String, // Cloudinary/S3 URL
      required: true,
    },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    caption: { type: String, required: true, maxlength: 2200 },
  },
  { timestamps: true }
);

export const Comment = mongoose.model("Comment", commentSchema);
export const LikeDislike = mongoose.model("LikeDislike", likeDislikeSchema);

export const Post = mongoose.model("Post", postSchema);
