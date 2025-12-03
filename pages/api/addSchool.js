import formidable from "formidable";
import fs from "fs";
import path from "path";
import { getPool } from "../../lib/db";

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  const form = formidable({ keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: "Upload error: " + err.message });

    let imgPath = "";
    if (files.image) {
      try {
        const old = files.image.filepath;
        const folder = path.join(process.cwd(), "public", "schoolImages");
        if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
        const filename = Date.now() + "_" + files.image.originalFilename;
        const newPath = path.join(folder, filename);
        fs.copyFileSync(old, newPath);
        imgPath = "/schoolImages/" + filename;
      } catch (fileErr) {
        return res.status(500).json({ error: "File copy error: " + fileErr.message });
      }
    }

    try {
      const pool = await getPool();
      await pool.execute(
        "INSERT INTO schools (name,address,city,state,contact,email_id,image) VALUES (?,?,?,?,?,?,?)",
        [
          fields.name[0],
          fields.address[0],
          fields.city[0],
          fields.state[0],
          fields.contact[0],
          fields.email_id[0],
          imgPath
        ]
      );
      res.json({ success: true });
    } catch (dbErr) {
      res.status(500).json({ error: "Database error: " + dbErr.message });
    }
  });
}
