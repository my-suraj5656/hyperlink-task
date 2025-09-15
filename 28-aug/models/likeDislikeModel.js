import mongoose from "mongoose";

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

const LikeDislike = mongoose.model("LikeDislike", likeDislikeSchema);
export default LikeDislike;
