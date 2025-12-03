import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/getSchools")
      .then(r => r.json())
      .then(setSchools);
  }, []);

  const styles = {
    container: { maxWidth: 1100, margin: "36px auto", padding: 20, fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial", color: "#0f172a" },
    heading: { fontSize: 26, marginBottom: 14 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 },
    card: { background: "#fff", borderRadius: 10, padding: 12, boxShadow: "0 6px 16px rgba(2,6,23,0.06)", border: "1px solid #eef2f6", display: "flex", flexDirection: "column", alignItems: "start" },
    img: { width: "100%", height: 140, objectFit: "cover", borderRadius: 8, marginBottom: 10, background: "#f3f4f6" },
    name: { fontSize: 16, fontWeight: 700, marginBottom: 6 },
    meta: { color: "#334155", fontSize: 13, marginBottom: 4 }
  };

  return (
    <div style={styles.container} className="container">
      <h2 style={styles.heading}>School List</h2>
      {schools.length === 0 ? (
        <p style={{ color: "#475569" }}>No schools found. You can add one on the Add School page.</p>
      ) : (
        <div style={styles.grid} className="grid">
          {schools.map(s => (
            <div style={styles.card} className="card" key={s.id}>
              <img style={styles.img} src={s.image || "/placeholder.png"} alt={s.name || "school"} />
              <h3 style={styles.name}>{s.name}</h3>
              <p style={styles.meta}>{s.address}</p>
              <p style={styles.meta}>{s.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
