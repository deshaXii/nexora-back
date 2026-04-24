const { MongoClient } = require("mongodb");

let client;

module.exports = async (req, res) => {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
  }

  const db = client.db("nexora");

  const visits = await db
    .collection("visits")
    .find({})
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();

  const total = await db.collection("visits").countDocuments();

  res.json({
    total,
    visits
  });
};