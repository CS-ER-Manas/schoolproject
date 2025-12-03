import { getPool } from "../../lib/db";

export default async function handler(req, res) {
  const pool = await getPool();
  const [rows] = await pool.query(
    "SELECT id,name,address,city,image FROM schools ORDER BY id DESC"
  );
  res.json(rows);
}
