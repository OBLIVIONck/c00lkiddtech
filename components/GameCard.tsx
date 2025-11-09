"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Game } from "@/lib/games";

type GameCardProps = {
  game: Game;
};

export function GameCard({ game }: GameCardProps) {
  const tagLine = useMemo(() => game.tags.join(" • "), [game.tags]);

  return (
    <article className="card" aria-labelledby={`${game.slug}-title`}>
      <header>
        <div className="tagList">
          {game.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <h2 id={`${game.slug}-title`}>{game.title}</h2>
      </header>
      <p>{game.description}</p>
      <footer>
        <Link href={`/games/${game.slug}`} className="playButton">
          Play now
        </Link>
        <span className="secondaryLink">{tagLine}</span>
      </footer>
    </article>
  );
}
