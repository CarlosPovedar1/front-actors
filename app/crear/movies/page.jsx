"use client"
import { useState } from "react"

export default function CrearMovie() {

  const [title, setTitle] = useState("")
  const [releaseDate, setReleaseDate] = useState("")
  const [actorName, setActorName] = useState("")
  const [prizeName, setPrizeName] = useState("")

  const crearPelicula = async () => {

    try {

      // Crear actor
      const actorRes = await fetch("http://localhost:3000/api/v1/actors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: actorName })
      })

      const actor = await actorRes.json()

      // Crear película
      const movieRes = await fetch("http://localhost:3000/api/v1/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          releaseDate: releaseDate
        })
      })

      const movie = await movieRes.json()

      // Asociar actor
      await fetch(
        `http://localhost:3000/api/v1/actors/${actor.id}/movies/${movie.id}`,
        { method: "POST" }
      )

      // Crear premio
      const prizeRes = await fetch("http://localhost:3000/api/v1/prizes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: prizeName })
      })

      const prize = await prizeRes.json()

      // Asociar premio
      await fetch(
        `http://localhost:3000/api/v1/movies/${movie.id}/prizes/${prize.id}`,
        { method: "POST" }
      )

      alert("Película creada correctamente")

    } catch (error) {
      console.error(error)
      alert("Error creando la película")
    }
  }

  return (

    <main style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          Crear Película
        </h1>

        <div style={styles.form}>

          <input
            placeholder="Título de la película"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Fecha de lanzamiento"
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Actor principal"
            value={actorName}
            onChange={(e) => setActorName(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Premio"
            value={prizeName}
            onChange={(e) => setPrizeName(e.target.value)}
            style={styles.input}
          />

          <button
            onClick={crearPelicula}
            style={styles.button}
          >
            Crear película
          </button>

        </div>

      </div>

    </main>
  )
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
    width: "380px",
    padding: "40px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  title: {
    marginBottom: "25px",
    color: "black"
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

}