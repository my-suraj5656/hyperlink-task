import dotenv from "dotenv";
import express from "express";
import userRoutes from "./routes/userRoutes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 5050;
app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Hi i am there");
// });

app.use("/api", userRoutes);

app.listen(port, () => {
  console.log(`Server is running on PORT ${port}`);
});
