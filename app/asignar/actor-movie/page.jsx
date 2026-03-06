"use client"

import { useEffect, useState } from "react"

export default function AsignarActorMovie() {

    const [actors, setActors] = useState([])
    const [movies, setMovies] = useState([])

    const [actorId, setActorId] = useState("")
    const [movieId, setMovieId] = useState("")

    useEffect(() => {

        fetch("http://localhost:3000/api/v1/actors")
            .then(res => res.json())
            .then(data => setActors(data))

        fetch("http://localhost:3000/api/v1/movies")
            .then(res => res.json())
            .then(data => setMovies(data))

    }, [])

    const asignar = async () => {

        await fetch(
            `http://localhost:3000/api/v1/actors/${actorId}/movies/${movieId}`,
            {
                method: "POST"
            }
        )

        alert("Actor asignado a la película")

    }

    return (

        <main style={styles.page}>

            <div style={styles.card}>

                <h1 style={styles.title}>Asignar Actor a Película</h1>

                <select
                    value={actorId}
                    onChange={(e) => setActorId(e.target.value)}
                    style={styles.input}
                >

                    <option value="">Seleccione actor</option>

                    {actors.map(actor => (
                        <option key={actor.id} value={actor.id}>
                            {actor.name}
                        </option>
                    ))}

                </select>

                <select
                    value={movieId}
                    onChange={(e) => setMovieId(e.target.value)}
                    style={styles.input}
                >

                    <option value="">Seleccione película</option>

                    {movies.map(movie => (
                        <option key={movie.id} value={movie.id}>
                            {movie.title}
                        </option>
                    ))}

                </select>

                <button
                    onClick={asignar}
                    style={styles.button}
                >

                    Asignar

                </button>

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
        fontFamily: "Arial"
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
        marginBottom: "20px"
    },

    input: {
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid black",
        marginBottom: "12px",
        width: "100%"
    },

    button: {
        padding: "12px",
        borderRadius: "6px",
        border: "none",
        backgroundColor: "#0070f3",
        color: "white",
        fontSize: "15px",
        cursor: "pointer",
        width: "100%"
    }

}