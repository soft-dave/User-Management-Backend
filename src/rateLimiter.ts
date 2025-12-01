import rateLimit from "express-rate-limit";

export const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many requests. Try again later.",
});

export const burstLimiter = rateLimit({
  windowMs: 10 * 1000, 
  max: 5,
  message: "Burst limit exceeded.",
});
