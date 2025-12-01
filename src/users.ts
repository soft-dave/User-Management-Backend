import type { Request, Response } from "express";
import { userCache, cacheStats } from "./cache";
import { userQueue } from "./queue";
import { waitForPendingRequest, savePendingRequest } from "./utils";
import { mockUsers } from "./mockUsers";

export async function getUser(req: Request, res: Response) {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  if (userCache.has(id)) {
    cacheStats.hits += 1;
    return res.json({ fromCache: true, data: userCache.get(id) });
  }

  cacheStats.misses += 1;

  const pending = waitForPendingRequest(id);
  if (pending) {
    return res.json({ fromCache: true, data: await pending });
  }

const jobPromise = userQueue.add({ id }).then(job =>
  job.finished().then((value) => {
    userCache.set(id, value);
    return value;
  })
);

  savePendingRequest(id, jobPromise);

  try {
    const data = await jobPromise;
    res.json({ fromCache: false, data });
  } catch {
    res.status(404).json({ message: "User not found" });
  }
}

export function createUser(req: Request, res: Response) {
  const { id, name, email } = req.body;

  mockUsers[id] = { id, name, email };
  userCache.set(id.toString(), mockUsers[id]);

  res.json({ message: "User created", user: mockUsers[id] });
}

export function clearCache(req: Request, res: Response) {
  userCache.clear();
  res.json({ message: "Cache cleared" });
}

export function cacheStatus(req: Request, res: Response) {
  res.json(cacheStats);
}
