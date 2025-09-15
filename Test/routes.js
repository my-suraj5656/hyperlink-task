import express from "express";
const router = express.Router();

/**
 * @swagger
 * /api/hello:
 *   get:
 *     summary: Returns Hello World
 *     responses:
 *       200:
 *         description: A simple greeting message
 */
router.get("/hello", (req, res) => {
  res.send("Hello World!");
});

/**
 * @swagger
 * /api/user/{id}:
 *   get:
 *     summary: Get user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A user object
 */
router.get("/user/:id", (req, res) => {
  res.json({ id: req.params.id, name: "John Doe" });
});

export default router;
