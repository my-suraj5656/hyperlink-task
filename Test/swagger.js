import swaggerJsdoc from "swagger-jsdoc";
// Swagger configuration
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "This is a simple API example with Swagger docs",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes.js"],
};

export const swaggerSpec = swaggerJsdoc(options);
