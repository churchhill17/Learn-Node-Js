const express = require("express");
const { createAudio } = require("./model/audioModel")

const app = express();
const PORT = 3000;

app.get("/synthesize", async (req, res) => {
  try {
    const file = await createAudio(req.query.text || "Hello!");
    res.send(`Audio saves at ${file}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("TTS failed");
  }
});

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

