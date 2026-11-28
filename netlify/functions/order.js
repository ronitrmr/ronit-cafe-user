const { MongoClient } = require("mongodb");
let client;
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  try {
    const d = JSON.parse(event.body || "{}");
    if (!d.id || !d.table || !Array.isArray(d.items) || d.items.length === 0 || d.items.length > 60)
      return { statusCode: 400, body: "Bad order" };
    client = client || new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    await client.db("cafe").collection("orders").insertOne({
      id: String(d.id).slice(0, 20),
      table: Number(d.table),
      items: d.items.map(i => ({ name: String(i.name).slice(0, 80), qty: Number(i.qty), price: Number(i.price) })),
      total: Number(d.total),
      note: String(d.note || "").slice(0, 200),
      status: "new",
      createdAt: new Date()
    });
    return { statusCode: 200, body: "ok" };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, body: "error" };
  }
};
