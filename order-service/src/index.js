import express from "express";

const app = express();

const PORT = 5003;

app.get("/", (req, res) => {
  res.send(`this is from the order of port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`user Service running on port ${PORT}`);
});
