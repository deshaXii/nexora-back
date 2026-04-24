const { MongoClient } = require("mongodb");

let cachedClient = null;

async function connectDB() {
  if (cachedClient) return cachedClient;

  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  cachedClient = client;
  return client;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const client = await connectDB();
    const db = client.db("tracker");

    const visit = {
      ip: req.headers["x-forwarded-for"] || "unknown",
      userAgent: req.headers["user-agent"] || "",
      page: req.body.page || "/",
      consent: req.body.consent || false,
      createdAt: new Date()
    };

    await db.collection("visits").insertOne(visit);

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};