import Link from "next/link";
import "./globals.css";

/** Fallback for paths outside any locale (middleware normally redirects these). */
export default function RootNotFound() {
  return (
    <html lang="en" className="dark">
      <body
        style={{
          display: "grid",
          placeItems: "center",
          minHeight: "100vh",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "4rem", margin: 0 }}>404</h1>
          <p>Page not found.</p>
          <Link href="/en" style={{ color: "#22d3ee" }}>
            Go home
          </Link>
        </main>
      </body>
    </html>
  );
}
