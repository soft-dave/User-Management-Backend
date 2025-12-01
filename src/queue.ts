import Queue from "bull";
import { mockUsers } from "./mockUsers";

const redisConfig = { host: "127.0.0.1", port: 6379 };

export const userQueue = new Queue("user-fetch", { redis: redisConfig });

userQueue.process(async (job) => {
  await new Promise((res) => setTimeout(res, 200));

  const id = Number(job.data.id);
  const user = mockUsers[id];

  if (!user) throw new Error("User not found");
  return user;
});

