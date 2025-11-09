import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { games } from "@/lib/games";

const gameMap = new Map(games.map((game) => [game.slug, game] as const));

type GamePageParams = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: GamePageParams): Metadata {
  const game = gameMap.get(params.slug);

  if (!game) {
    return {
      title: "Game not found | c00lkiddtech Arcade"
    };
  }

  const title = `${game.title} | c00lkiddtech Arcade`;
  const description = game.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://c00lkiddtech.vercel.app/games/${game.slug}`,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}

export default function GamePage({ params }: GamePageParams) {
  const game = gameMap.get(params.slug);

  if (!game) {
    notFound();
  }

  return (
    <main style={{ maxWidth: "960px", padding: "2rem 1.5rem 4rem" }}>
      <Link
        href="/"
        className="secondaryLink"
        style={{ display: "inline-block", marginBottom: "1.5rem" }}
      >
        ← Back to library
      </Link>
      <header style={{ marginBottom: "1.5rem" }}>
        <div className="tagList">
          {game.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <h1 style={{ margin: "0.5rem 0 0.75rem", fontSize: "2.25rem" }}>{game.title}</h1>
        <p style={{ color: "rgba(226, 232, 240, 0.78)", margin: 0 }}>{game.description}</p>
      </header>
      <div className="embedContainer">
        <iframe src={game.iframeSrc} title={`${game.title} game`} allowFullScreen loading="lazy" />
      </div>
      {game.externalUrl ? (
        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          Having trouble loading?{" "}
          <a href={game.externalUrl} target="_blank" rel="noreferrer" className="secondaryLink">
            Open {game.title} in a new tab
          </a>
          .
        </p>
      ) : null}
    </main>
  );
}
