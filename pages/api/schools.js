import db from "../../lib/db";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { name, address, city, state, contact, email_id, image } = req.body;

      const [result] = await db.execute(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, email_id, image]
      );

      res
        .status(201)
        .json({ message: "School added successfully", id: result.insertId });
    } catch (error) {
      res.status(500).json({ error: "Database error: " + error.message });
    }
  } else if (req.method === "GET") {
    try {
      const [rows] = await db.execute("SELECT * FROM schools ORDER BY id DESC");
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ error: "Database error: " + error.message });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
