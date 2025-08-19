# Users API (Node.js + Express + MongoDB)

This API exposes a single endpoint `GET /users/:id` that fetches a user document by `_id` **only if** their `age` is greater than 21. It returns JSON on success, `404 Not Found` if no matching user exists, and **gracefully** returns `400 Bad Request` for invalid ObjectId formats.

**Approach:** A minimal Express server connects once to MongoDB using the official driver. The route validates `ObjectId`, queries the `users` collection with a compound filter `{ _id, age: { $gt: 21 } }`, and returns clean error responses for invalid IDs, not-found cases, and unexpected server errors.

## Quick Start

1. **Install**
   ```bash
   npm install
   cp .env.example .env
   # Edit .env with your values
   ```

2. **Run**
   ```bash
   npm run dev
   # or: npm start
   ```

3. **Test**
   ```bash
   # Replace <id> with a real _id from your "users" collection
   curl http://localhost:3000/users/<id>
   ```

## Sample Schema
```json
{
  "_id": "ObjectId",
  "name": "John Doe",
  "email": "johndoe@email.com",
  "age": 30
}
```

## Notes
- Collection name: `users`
- Env vars: `MONGODB_URI`, `DB_NAME`, `PORT` (optional)
- Health check: `GET /health`
