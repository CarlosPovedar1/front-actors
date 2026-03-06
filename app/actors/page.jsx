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
    <main style={{ padding: 24 }}>
      <header style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h1>Actores</h1>
        <Link href="/crear">Ir a crear actor</Link>
      </header>

      {loading && <p>Cargando...</p>}

      {!loading && actors.length === 0 && <p>No hay actores.</p>}

      <ul style={{ display: "grid", gap: 12, padding: 0, listStyle: "none" }}>
        {actors.map((a) => (
          <li key={a.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div>
                <strong>{a.name}</strong>
                <div>{a.nationality}</div>
                <div>{a.birthday}</div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => startEdit(a)}>Editar</button>
                <button onClick={() => deleteActor(a.id)}>Eliminar</button>
              </div>
            </div>

            {editingId === a.id && (
              <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
                <input
                  placeholder="Nombre"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                />
                <input
                  placeholder="Foto (URL)"
                  value={form.photo}
                  onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))}
                />
                <input
                  placeholder="Nacionalidad"
                  value={form.nationality}
                  onChange={(e) => setForm((p) => ({ ...p, nationality: e.target.value }))}
                />
                <input
                  placeholder="Cumpleaños (YYYY-MM-DD)"
                  value={form.birthday}
                  onChange={(e) => setForm((p) => ({ ...p, birthday: e.target.value }))}
                />
                <textarea
                  placeholder="Biografía"
                  value={form.biography}
                  onChange={(e) => setForm((p) => ({ ...p, biography: e.target.value }))}
                />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={saveEdit}>Guardar</button>
                  <button onClick={() => setEditingId(null)}>Cancelar</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}