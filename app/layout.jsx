import "./globals.css";
import { ActorsProvider } from "@/context/ActorsContext";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ActorsProvider>{children}</ActorsProvider>
      </body>
    </html>
  );
}