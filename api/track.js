const { MongoClient } = require("mongodb");

let client;

module.exports = async (req, res) => {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
  }

  const db = client.db("nexora");

  await db.collection("visits").insertOne({
    ip: req.headers["x-forwarded-for"] || "",
    userAgent: req.headers["user-agent"],
    page: req.body.page,
    createdAt: new Date()
  });

  res.json({ success: true });
};