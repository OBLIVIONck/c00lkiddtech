"use client";

import { useMemo, useState } from "react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { GameCard } from "@/components/GameCard";
import { categories, games } from "@/lib/games";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]["id"]>(
    "all"
  );

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesCategory = category === "all" || game.category === category;
      const matchesSearch = `${game.title} ${game.description} ${game.tags.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const [featured, discover] = useMemo(() => {
    return [filteredGames.slice(0, 3), filteredGames.slice(3)];
  }, [filteredGames]);

  return (
    <>
      <header>
        <h1>c00lkiddtech Arcade</h1>
        <p>
          Your new home for fast, unblocked browser games. Dive into endless runners, idle
          clickers, retro classics, and multiplayer mayhem—all hosted on Vercel for blazing
          performance.
        </p>
        <div className="searchBar">
          <label htmlFor="game-search" className="sr-only">
            Search games
          </label>
          <input
            id="game-search"
            type="search"
            placeholder="Search for Slope, Cookie Clicker, Retro Bowl…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </header>
      <main>
        <section aria-labelledby="featured-games">
          <div className="sectionHeader">
            <div>
              <h2 id="featured-games">Featured hits</h2>
              <p>These all-time favorites are ready the moment you land.</p>
            </div>
          </div>
          <div className="grid">
            {featured.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </section>

        <section aria-labelledby="discover-games">
          <div className="sectionHeader">
            <div>
              <h2 id="discover-games">Discover more</h2>
              <p>Filter by genre or keep typing to zero in on your next obsession.</p>
            </div>
          </div>
          <CategoryTabs activeCategory={category} onSelect={setCategory} />
          <div className="grid" role="list">
            {discover.length > 0 ? (
              discover.map((game) => <GameCard key={game.slug} game={game} />)
            ) : (
              <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
                No games found—try a different search or category.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
