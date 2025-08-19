// server.js
require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();

// --- Config ---
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME || 'sampledb';

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in environment.');
  process.exit(1);
}

let db;

// --- Connect to Mongo once, reuse client ---
(async function init() {
  try {
    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db(DB_NAME);
    app.locals.db = db;

    // Health check
    app.get('/health', (_req, res) => res.json({ ok: true }));

    // GET /users/:id — returns user JSON if found AND age > 21
    app.get('/users/:id', async (req, res) => {
      const { id } = req.params;

      // Bonus: gracefully handle invalid ObjectId
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user id format.' });
      }

      try {
        const user = await db
          .collection('users')
          .findOne({ _id: new ObjectId(id), age: { $gt: 21 } });

        if (!user) {
          // Either not found or age <= 21
          return res.status(404).json({ error: 'User not found.' });
        }

        return res.json(user);
      } catch (err) {
        console.error('Error fetching user:', err);
        return res.status(500).json({ error: 'Internal server error.' });
      }
    });

    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to initialize server:', err);
    process.exit(1);
  }
})();