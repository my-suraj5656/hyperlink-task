import express from "express";
import dotenv from "dotenv";
import conn from "./conn/conn.js";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import likeDislikeRoutes from "./routes/likeDislikeRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 2050;

// user routes
app.use("/api", userRoutes);

// post routes
app.use("/api", postRoutes);

// like-dislike routes
app.use("/api", likeDislikeRoutes);

// comment routes;
app.use("/api", commentRoutes);

conn().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});
