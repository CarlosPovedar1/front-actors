"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ActorsContext = createContext(null);

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3000";

export function ActorsProvider({ children }) {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchActors() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/actors`);
      if (!res.ok) throw new Error("Error cargando actores");
      const data = await res.json();
      setActors(Array.isArray(data) ? data : (data.data ?? []));
    } finally {
      setLoading(false);
    }
  }

  async function createActor(newActor) {

    try {
      const res = await fetch(`${API_BASE}/api/v1/actors`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newActor),
      });

      if (res.ok) {
        const created = await res.json();
        setActors((prev) => [created, ...prev]);
        return;
      }
    } catch (_) {}


    setActors((prev) => [{ ...newActor, id: crypto.randomUUID() }, ...prev]);
  }

  async function updateActor(id, updatedFields) {
    try {
      const res = await fetch(`${API_BASE}/api/v1/actors/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });

      if (res.ok) {
        const updated = await res.json();
        setActors((prev) => prev.map((a) => (a.id === id ? updated : a)));
        return;
      }
    } catch (_) {}


    setActors((prev) => prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a)));
  }

  async function deleteActor(id) {
    try {
      const res = await fetch(`${API_BASE}/api/v1/actors/${id}`, { method: "DELETE" });
  
    } catch (_) {}

    setActors((prev) => prev.filter((a) => a.id !== id));
  }

  useEffect(() => {
    fetchActors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({ actors, setActors, loading, fetchActors, createActor, updateActor, deleteActor }),
    [actors, loading]
  );

  return <ActorsContext.Provider value={value}>{children}</ActorsContext.Provider>;
}

export function useActors() {
  const ctx = useContext(ActorsContext);
  if (!ctx) throw new Error("useActors debe usarse dentro de ActorsProvider");
  return ctx;
}