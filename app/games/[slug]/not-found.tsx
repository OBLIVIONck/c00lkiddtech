import Link from "next/link";

export default function GameNotFound() {
  return (
    <main style={{ maxWidth: "640px", margin: "0 auto", padding: "4rem 1.5rem" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Game not found</h1>
      <p style={{ color: "rgba(226, 232, 240, 0.78)", marginBottom: "2rem" }}>
        The game you were looking for isn&apos;t in our library yet. Check back soon—we add new
        titles regularly.
      </p>
      <Link href="/" className="playButton" style={{ textDecoration: "none", display: "inline-block" }}>
        Browse all games
      </Link>
    </main>
  );
}
