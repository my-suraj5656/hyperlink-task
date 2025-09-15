import express from "express";
import dotenv from "dotenv";
import conn from "./database/conn/connection.js";
import cors from "cors";
import authRoute1 from "./modules/v1/auth/routes/authRoute.js";
import userRoute1 from "./modules/v1/user/routes/userRoutes.js";
import countryRoute1 from "./modules/v1/country/routes/countryRoutes.js";
import postRoutes1 from "./modules/v1/post/routes/postRoutes.js";
import likeDislikeRoutes1 from "./modules/v1/likeDislike/routes/likeDislikeRoutes.js";
import commentRoutes1 from "./modules/v1/comment/routes/commentRoutes.js";
import middleware from "./middleware/headerValidator.js";
import swaggerUi from "swagger-ui-express";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(express.text());
app.use(cors());
dotenv.config();

// middleware for Validate the token
app.use("/api/v1/user", middleware.validateHeaderToken);

app.use("/api/v1/post", middleware.validateHeaderToken);

// auth-Routes
app.use("/api/v1/auth", authRoute1);

// user-Routes
app.use("/api/v1/user", userRoute1);

// post-Routes
app.use("/api/v1/post", postRoutes1);

// likedislike-Routes
app.use("/api/v1/post/likedislike", likeDislikeRoutes1);

// comment-Routes
app.use("/api/v1/post/comment", commentRoutes1);

// country-Routes
app.use("/api/v1/country", countryRoute1);

//swagger
const swaggerDocument = JSON.parse(
  fs.readFileSync("./document/swagger_doc.json", "utf8")
);

// Serve Swagger UI at /docs

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Listen to port
conn().then(() => {
  try {
    app.listen(process.env.Port);
    console.log("Server is running on PORT", process.env.Port || 5050);
  } catch (error) {
    console.log("Failed to connect", error);
  }
});
