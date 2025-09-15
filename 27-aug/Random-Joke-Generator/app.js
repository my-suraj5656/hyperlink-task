import express from "express";
import dotenv from "dotenv";
const app = express();
app.use(express.json());
dotenv.config();
const port = process.env.PORT || 5050;

let jokes = [
  "Why dont skeletons fight each other? They dont have the guts.",
  "Parallel lines have so much in common… its a shame theyll never meet.",
  "Why did the scarecrow win an award? Because he was outstanding in his field.",
];

// add jokes
app.post("/addjoke", (req, res) => {
  try {
    const { joke } = req.body;
    if (!joke) {
      return res
        .status(400)
        .json({ message: "jokes must be required for adding" });
    }
    jokes.push(joke);
    return res.status(200).json({ message: "Joke added successfully", jokes });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
});

// getall jokes
app.get("/getalljokes", (req, res) => {
  try {
    res.status(200).json({ message: "Data fetching successfully", jokes });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
});

// random jokes
app.get("/randomjokes", (req, res) => {
  try {
    const index = Math.floor(Math.random() * jokes.length);
    const randomjoke = jokes[index];
    res.status(200).json(randomjoke);
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
