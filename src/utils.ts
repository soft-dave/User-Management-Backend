const pendingRequests = new Map();

export function waitForPendingRequest(id: string) {
  return pendingRequests.get(id);
}

export function savePendingRequest(id: string, promise: Promise<any>) {
  pendingRequests.set(id, promise);

  promise.finally(() => pendingRequests.delete(id));
}
