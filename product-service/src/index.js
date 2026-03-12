import express from "express";

const app = express();

const PORT = 5004;

app.get("/", (req, res) => {
  res.send(`this is from the user Product Service of port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`user Service running on port ${PORT}`);
});
