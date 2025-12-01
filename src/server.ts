import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { getUser, createUser, clearCache, cacheStatus } from "./users";
import { limiter, burstLimiter } from "./rateLimiter";

const app = express();
app.set("trust proxy", 1);
app.use(cors());
app.use(bodyParser.json());

app.get("/users/:id", (req, res, next) => {
  console.log("🔥 GET /users/:id reached");
  next();
}, limiter, burstLimiter, getUser);
app.post("/users", createUser);
app.get("/cache-status", cacheStatus);
app.delete("/cache", clearCache);

app.listen(8000, () => console.log("Server running on port 8000"));
