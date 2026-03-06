import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>CRUD Actores</h1>
      <ul>
        <li><Link href="/actors">Ver lista de actores</Link></li>
        <li><Link href="/crear">Crear actor</Link></li>
      </ul>
    </main>
  );
}

