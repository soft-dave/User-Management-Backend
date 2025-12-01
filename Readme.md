# User Data API — Express.js + TypeScript + LRU Cache + Bull Queue + Rate Limiting

This project implements a high-performance Express.js API using TypeScript with:
- Advanced LRU caching
- Queue-based asynchronous processing (Bull + Redis)
- Burst-aware rate limiting
- Concurrent request deduplication
- Mock database simulation
- User creation + cache management endpoints

## 🚀 Features
### 1. LRU In-Memory Cache (60s TTL)
- Uses lru-cache with a 60-second TTL.
- Tracks cache hits, misses, and size.
- Prevents repeated DB calls.

### 2. Rate Limiting
Two layers:
- 10 requests/minute
- 5 requests/10 seconds (burst)

### 3. Asynchronous Queue Processing
- Uses Bull + Redis.
- Simulates slow DB calls with 200ms delay.
- Ensures non-blocking async execution.

### 4. Concurrent Request Deduplication
Only one DB fetch occurs even when multiple requests for the same ID arrive.

## 🛠 Setup
```bash
npm install
redis-server
npx ts-node src/server.ts
```

Server available at:
```
http://localhost:8000
```

## 🧪 API Testing

### GET /users/:id
```
GET http://localhost:8000/users/1
```

### POST /users
```
POST http://localhost:8000/users
{
  "id": 10,
  "name": "New User",
  "email": "new@example.com"
}
```

### DELETE /cache
```
DELETE http://localhost:8000/cache
```

### GET /cache-status
```
GET http://localhost:8000/cache-status
```

## 📘 How It Works

### Caching Strategy
- LRU cache stores user data for 60s.
- Reduces DB calls and improves speed.
- Tracks hits, misses, and size.

### Rate Limiting
- express-rate-limit controls traffic.
- Uses long window + burst window strategy.

### Async Processing
- Bull queue simulates database latency.
- Worker processes jobs asynchronously.
- Ensures high throughput without blocking.

## ✔ You're ready to test the API now!
