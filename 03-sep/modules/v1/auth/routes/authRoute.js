import express from "express";
import authController from "../controllers/authController.js";
import middleware from "../../../../middleware/headerValidator.js";

const router = express.Router();

router.post("/signup", authController.signup);

router.post("/login", authController.login);

router.post("/logout", middleware.validateHeaderToken, authController.logout);

router.post("/encrypt", authController.encrypt);

export default router;
