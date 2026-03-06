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
    router.push("/actors"); // vuelve a la lista
  }

  return (
    <main style={{ padding: 24 }}>
      <header style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h1>Crear Actor</h1>
        <Link href="/actors">Volver a actores</Link>
      </header>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10, maxWidth: 520 }}>
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          required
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
        <button type="submit">Crear</button>
      </form>
    </main>
  );
}