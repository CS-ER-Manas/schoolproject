import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [msg, setMsg] = useState("");

  async function submitForm(data) {
    const fd = new FormData();
    Object.keys(data).forEach(k => {
      if (k === "image") fd.append(k, data[k][0]);
      else fd.append(k, data[k]);
    });

    const res = await fetch("/api/addSchool", { method: "POST", body: fd });
    const json = await res.json();
    setMsg(json.success ? "Saved!" : json.error);
    if (json.success) reset();
  }

  const styles = {
    container: {
      maxWidth: 900,
      margin: "36px auto",
      padding: 20,
      fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
      color: "#0f172a",
    },
    heading: { marginBottom: 12, fontSize: 28, fontWeight: 700 },
    formCard: {
      background: "#ffffff",
      borderRadius: 12,
      boxShadow: "0 6px 18px rgba(2,6,23,0.08)",
      padding: 20,
      border: "1px solid #e6eef2",
    },
    label: { display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600, color: "#0b1220" },
    input: { width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 12, fontSize: 14 },
    textarea: { minHeight: 100, resize: "vertical", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 12, fontSize: 14 },
    fileInput: { marginBottom: 12 },
    button: { background: "#0ea5a4", color: "white", padding: "10px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 700 },
    msgSuccess: { marginTop: 12, color: "#065f46", fontWeight: 600 },
    msgError: { marginTop: 12, color: "#dc2626", fontWeight: 600 }
  };

  return (
    <div style={styles.container} className="container">
      <h2 style={styles.heading}>Add School</h2>
      <div style={styles.formCard} className="form-card">
        <form onSubmit={handleSubmit(submitForm)}>
          <label style={styles.label}>Name</label>
          <input style={styles.input} {...register("name", { required: true })} />
          {errors.name && <p style={{ color: "#dc2626", marginTop: -8, marginBottom: 12 }}>Required</p>}

          <label style={styles.label}>Address</label>
          <textarea style={styles.textarea} {...register("address", { required: true })}></textarea>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={styles.label}>City</label>
              <input style={styles.input} {...register("city", { required: true })} />
            </div>
            <div>
              <label style={styles.label}>State</label>
              <input style={styles.input} {...register("state", { required: true })} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={styles.label}>Contact</label>
              <input style={styles.input} {...register("contact", { required: true })} />
            </div>
            <div>
              <label style={styles.label}>Email</label>
              <input style={styles.input} {...register("email_id", { required: true })} />
            </div>
          </div>

          <label style={styles.label}>Image</label>
          <input style={styles.fileInput} type="file" {...register("image")} />

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 6 }}>
            <button style={styles.button} className="button">Save</button>
            {msg && (
              <p style={msg === "Saved!" ? styles.msgSuccess : styles.msgError}>{msg}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
