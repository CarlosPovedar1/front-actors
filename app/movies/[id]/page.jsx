"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function MovieDetail() {

  const { id } = useParams()

  const [movie, setMovie] = useState(null)

  useEffect(() => {

    fetch(`http://localhost:3000/api/v1/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data))

  }, [id])

  if (!movie) return <p>Cargando...</p>

  return (

    <main style={styles.page}>

      <div style={styles.card}>

        <h1>{movie.title}</h1>

        <p>Fecha: {movie.releaseDate}</p>

        <h3>Actores</h3>

        {movie.actors?.map(actor => (
          <p key={actor.id}>{actor.name}</p>
        ))}

      </div>

    </main>

  )
}

const styles = {

  page:{
    backgroundColor:"white",
    color:"black",
    minHeight:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    fontFamily:"Arial"
  },

  card:{
    padding:"40px",
    border:"1px solid #ddd",
    borderRadius:"10px",
    boxShadow:"0 4px 12px rgba(0,0,0,0.1)"
  }

}