import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        backgroundColor: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "350px",
        }}
      >
        <h1 style={{ marginBottom: "30px", color: "#333" }}>Sistema de Películas</h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

          <Link href="/actors">
            <button style={buttonStyle}>Ver actores</button>
          </Link>

          <Link href="/crear/actors">
            <button style={buttonStyle}>Crear actor</button>
          </Link>

          <Link href="/movies">
            <button style={buttonStyle}>Ver películas</button>
          </Link>

          <Link href="/crear/movies">
            <button style={buttonStyle}>Crear película</button>
          </Link>

          <Link href="/crear/prizes">
            <button style={buttonStyle}>Crear premio</button>
          </Link>
          <Link href="/asignar/actor-movie">
            <button style={buttonStyle}>
              Asignar actor a película
            </button>
          </Link>

        </div>
      </div>
    </main>
  );
}

const buttonStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#0070f3",
  color: "white",
  fontSize: "15px",
  cursor: "pointer",
};