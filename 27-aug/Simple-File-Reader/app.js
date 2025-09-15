import express from "express";
import dotenv from "dotenv";
import fs from "fs";
const app = express();
app.use(express.json());
dotenv.config();
const port = process.env.PORT || 5050;

// write
app.post("/write", (req, res) => {
  try {
    const { filename, content } = req.body;

    if (!filename || !content) {
      return res
        .status(400)
        .json({ message: "filename and content is required" });
    }

    fs.writeFile(filename, content, (err) => {
      if (err) {
        return res.status(400).json({ message: "Error while writing" });
      }
      return res
        .status(200)
        .json({ message: "Data is successfully writen in file", content });
    });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
});

// read
app.get("/read", (req, res) => {
  try {
    const { filename } = req.body;

    fs.readFile(filename, "utf8", (err, data) => {
      if (err) {
        return res.status(400).json({ message: "filename not exit", err });
      }
      return res
        .status(200)
        .json({ message: "File content fetch successfully", data });
    });
  } catch (error) {
    return res.status(500).json({ message: "Error occured", error });
  }
});

// append
app.post("/append", (req, res) => {
  try {
    const { filename, content } = req.body;

    if (!filename || !content) {
      return res
        .status(400)
        .json({ message: "filename and content is required for appending" });
    }

    fs.appendFile(filename, content, (err) => {
      if (err) {
        return res
          .status(400)
          .json({ message: "Error appending the file", err });
      }
      return res
        .status(200)
        .json({ message: "Content appended successfully to existing file" });
    });
  } catch (error) {
    res.status(500).json({ message: "Error occured", error });
  }
});

// delete
app.delete("/delete", (req, res) => {
  try {
    const { filename } = req.body;

    if (!filename) {
      return res
        .status(400)
        .json({ message: "filename is required for deleting" });
    }

    fs.unlink(filename, (err) => {
      if (err) {
        return res.status(400).json({ message: "Error deleting the file" });
      }
      return res.status(200).json({ message: "file deleted successfully" });
    });
  } catch (error) {
      return res.status(500).json({ message: "Error occured", error });

  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
