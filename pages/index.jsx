import Link from "next/link";

export default function Home() {
  const styles = {
    container: { maxWidth: 900, margin: "48px auto", padding: 20, textAlign: "center", fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial" },
    title: { fontSize: 36, marginBottom: 8, color: "#0b1220" },
    nav: { fontSize: 16, color: "#0f172a" },
    link: { color: "#0ea5a4", fontWeight: 700, textDecoration: "none", margin: "0 8px" }
  };

  return (
    <div style={styles.container} className="container">
      <h1 style={styles.title}>School Project</h1>
      <p style={styles.nav}>
        <Link href="/addSchool" style={styles.link}>Add School</Link>
        |
        <Link href="/showSchools" style={styles.link}>Show Schools</Link>
      </p>
    </div>
  );
}
