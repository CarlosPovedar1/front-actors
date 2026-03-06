"use client"

import { useState } from "react"

export default function CrearPrize() {

  const [name, setName] = useState("")
  const [organization, setOrganization] = useState("")
  const [description, setDescription] = useState("")

  const crearPrize = async () => {

    await fetch("http://localhost:3000/api/v1/prizes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        organization: organization,
        description: description
      })
    })

    alert("Premio creado")
  }

  return (

    <main style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.title}>
          Crear Premio
        </h1>

        <div style={styles.form}>

          <input
            placeholder="Nombre del premio"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Organización"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
          />

          <button
            onClick={crearPrize}
            style={styles.button}
          >
            Crear premio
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
    marginBottom: "25px"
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
    fontSize: "14px"
  },

  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid black",
    minHeight: "70px",
    fontSize: "14px"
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