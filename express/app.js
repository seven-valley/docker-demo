const express = require ("express");
const { MongoClient } = require ("mongodb");

const app = express();
app.use(express.json());

const url = process.env.MONGO_URL;
const client = new MongoClient(url);

app.get("/", (req, res) => {
  res.send("API Express + MongoDB OK 🚀");
});

// Exemple : insérer un document
app.post("/users", async (req, res) => {
  try {
    await client.connect();
    const db = client.db("testdb");
    const result = await db.collection("users").insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Exemple : lire tous les documents
app.get("/users", async (req, res) => {
  try {
    await client.connect();
    const db = client.db("testdb");
    const users = await db.collection("users").find().toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("API Express running on port 3000"));
