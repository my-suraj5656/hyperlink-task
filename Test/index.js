import express from "express";
import swaggerUi from "swagger-ui-express";
import routes from "./routes.js";
import { swaggerSpec } from "./swagger.js";
const app = express();

// Swagger UI endpoint
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(routes);

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
  console.log("📘 Swagger docs at http://localhost:3000/api-docs");
});
