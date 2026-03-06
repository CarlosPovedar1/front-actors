"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function Movies() {

  const [movies, setMovies] = useState([])

  useEffect(() => {

    fetch("http://localhost:3000/api/v1/movies")
      .then(res => res.json())
      .then(data => setMovies(data))

  }, [])

  return (

    <main style={styles.page}>

      <div style={styles.container}>

        <h1 style={styles.title}>Películas</h1>

        <div style={styles.grid}>

          {movies.map(movie => (

            <div key={movie.id} style={styles.card}>

              <h3 style={styles.movieTitle}>
                {movie.title}
              </h3>

              <p style={styles.date}>
                Fecha: {movie.releaseDate}
              </p>

              <p>
                <strong>Actor:</strong>{" "}
                {movie.actors?.length > 0
                  ? movie.actors[0].name
                  : "No actor"}
              </p>

              <p>
                <strong>Premio:</strong>{" "}
                {movie.prizes?.length > 0
                  ? movie.prizes[0].name
                  : "No premio"}
              </p>

              <Link href={`/movies/${movie.id}`}>
                <button style={styles.button}>
                  Ver detalle
                </button>
              </Link>

            </div>

          ))}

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
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center"
  },

  container: {
    width: "800px"
  },

  title: {
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gap: "20px"
  },

  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },

  movieTitle: {
    marginBottom: "8px"
  },

  date: {
    marginBottom: "10px"
  },

  button: {
    marginTop: "12px",
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#0070f3",
    color: "white",
    cursor: "pointer"
  }

}