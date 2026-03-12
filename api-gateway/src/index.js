import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import cors from "cors";
const app = express();
const PORT = 6005;
app.use(cors());

const router = {
  "/": "http://127.0.0.1:8000",
  "/user": "http://127.0.0.1:5001",
  "/cart": "http://127.0.0.1:5002",
  "/order": "http://127.0.0.1:5003",
  "/product": "http://127.0.0.1:5004",
};

// creating the routes

app.use(
  "/user",
  createProxyMiddleware({
    target: "http://127.0.0.1:5001",
  }),
);

app.use(
  "/cart",
  createProxyMiddleware({
    target: "http://127.0.0.1:5002",
  }),
);

app.use(
  "/order",
  createProxyMiddleware({
    target: "http://127.0.0.1:5003",
  }),
);

app.use(
  "/product",
  createProxyMiddleware({
    target: "http://127.0.0.1:5004",
  }),
);

app.listen(PORT, () => {
  console.log(`api gateway running on port ${PORT}`);
});
