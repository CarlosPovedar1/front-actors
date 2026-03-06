"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useActors } from "@/context/ActorsContext";

export default function CrearActorPage() {
  const router = useRouter();
  const { createActor } = useActors();

  const [form, setForm] = useState({
    name: "",
    photo: "",
    nationality: "",
    birthday: "",
    biography: "",
  });

  async function onSubmit(e) {
    e.preventDefault();
    await createActor(form);
    router.push("/actors");
  }

  return (
    <main style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          Crear Actor
        </h1>

        <Link href="/actors" style={styles.link}>
          Volver a actores
        </Link>

        <form onSubmit={onSubmit} style={styles.form}>

          <input
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            required
            style={styles.input}
          />

          <input
            placeholder="Foto (URL)"
            value={form.photo}
            onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))}
            style={styles.input}
          />

          <input
            placeholder="Nacionalidad"
            value={form.nationality}
            onChange={(e) =>
              setForm((p) => ({ ...p, nationality: e.target.value }))
            }
            style={styles.input}
          />

          <input
            placeholder="Cumpleaños (YYYY-MM-DD)"
            value={form.birthday}
            onChange={(e) =>
              setForm((p) => ({ ...p, birthday: e.target.value }))
            }
            style={styles.input}
          />

          <textarea
            placeholder="Biografía"
            value={form.biography}
            onChange={(e) =>
              setForm((p) => ({ ...p, biography: e.target.value }))
            }
            style={styles.textarea}
          />

          <button type="submit" style={styles.button}>
            Crear actor
          </button>

        </form>

      </div>

    </main>
  );
}

const styles = {

  page: {
    backgroundColor: "white",
    color: "black",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif"
  },

  card: {
    width: "420px",
    padding: "40px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  title: {
    marginBottom: "10px",
    color: "black"
  },

  link: {
    display: "block",
    marginBottom: "20px",
    color: "#0070f3",
    textDecoration: "none",
    fontSize: "14px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid black",
    fontSize: "14px",
    color: "black"
  },

  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid black",
    fontSize: "14px",
    color: "black",
    minHeight: "80px"
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#0070f3",
    color: "white",
    fontSize: "15px",
    cursor: "pointer"
  }

};