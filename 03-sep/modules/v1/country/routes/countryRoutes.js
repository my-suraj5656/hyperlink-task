import express from "express";
import countryController from "../controllers/countryController.js";
const router = express.Router();

router.get("/getallcountry", countryController.getAllCountry);

export default router;
