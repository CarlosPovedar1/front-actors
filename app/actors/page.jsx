"use client";

import Link from "next/link";
import { useState } from "react";
import { useActors } from "@/context/ActorsContext";

export default function ActorsPage() {

  const { actors, loading, updateActor, deleteActor } = useActors();
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    photo: "",
    nationality: "",
    birthday: "",
    biography: "",
  });

  function startEdit(actor) {
    setEditingId(actor.id);
    setForm({
      name: actor.name ?? "",
      photo: actor.photo ?? "",
      nationality: actor.nationality ?? "",
      birthday: actor.birthday ?? "",
      biography: actor.biography ?? "",
    });
  }

  async function saveEdit() {
    await updateActor(editingId, form);
    setEditingId(null);
  }

  return (

    <main style={styles.page}>

      <div style={styles.container}>

        <header style={styles.header}>
          <h1 style={styles.title}>Actores</h1>

          <Link href="/crear" style={styles.link}>
            Crear actor
          </Link>
        </header>

        {loading && <p>Cargando...</p>}

        {!loading && actors.length === 0 && <p>No hay actores.</p>}

        <ul style={styles.list}>

          {actors.map((a) => (

            <li key={a.id} style={styles.card}>

              <div style={styles.cardHeader}>

                <div>
                  <strong>{a.name}</strong>
                  <div>{a.nationality}</div>
                  <div>{a.birthday}</div>
                </div>

                <div style={styles.actions}>
                  <button
                    style={styles.editButton}
                    onClick={() => startEdit(a)}
                  >
                    Editar
                  </button>

                  <button
                    style={styles.deleteButton}
                    onClick={() => deleteActor(a.id)}
                  >
                    Eliminar
                  </button>
                </div>

              </div>

              {editingId === a.id && (

                <div style={styles.editForm}>

                  <input
                    placeholder="Nombre"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    style={styles.input}
                  />

                  <input
                    placeholder="Foto (URL)"
                    value={form.photo}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, photo: e.target.value }))
                    }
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

                  <div style={styles.editActions}>
                    <button style={styles.saveButton} onClick={saveEdit}>
                      Guardar
                    </button>

                    <button
                      style={styles.cancelButton}
                      onClick={() => setEditingId(null)}
                    >
                      Cancelar
                    </button>
                  </div>

                </div>

              )}

            </li>

          ))}

        </ul>

      </div>

    </main>
  );
}

const styles = {

  page: {
    backgroundColor: "white",
    color: "black",
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center"
  },

  container: {
    width: "700px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  title: {
    color: "black"
  },

  link: {
    textDecoration: "none",
    backgroundColor: "#0070f3",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px"
  },

  list: {
    listStyle: "none",
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  card: {
    border: "1px solid #ddd",
    padding: "16px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  actions: {
    display: "flex",
    gap: "8px"
  },

  editButton: {
    backgroundColor: "#0070f3",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  deleteButton: {
    backgroundColor: "#e63946",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  editForm: {
    marginTop: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },

  input: {
    padding: "8px",
    border: "1px solid black",
    borderRadius: "6px"
  },

  textarea: {
    padding: "8px",
    border: "1px solid black",
    borderRadius: "6px",
    minHeight: "60px"
  },

  editActions: {
    display: "flex",
    gap: "8px",
    marginTop: "6px"
  },

  saveButton: {
    backgroundColor: "#2a9d8f",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  cancelButton: {
    backgroundColor: "#aaa",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  }

};