export type GameCategory =
  | "endless"
  | "idle"
  | "puzzle"
  | "arcade"
  | "retro"
  | "multiplayer"
  | "sports";

export type Game = {
  slug: string;
  title: string;
  description: string;
  category: GameCategory;
  tags: string[];
  iframeSrc: string;
  externalUrl?: string;
};

export const games: Game[] = [
  {
    slug: "slope",
    title: "Slope",
    description:
      "Dodge obstacles and survive the never-ending neon course in this fast-paced runner.",
    category: "endless",
    tags: ["skill", "3d", "runner"],
    iframeSrc: "https://games.cdn.famobi.com/html5games/s/slope/v180/?fg_domain=play.famobi.com&fg_aid=A1000-1&fg_uid=4662a946-6091-4f19-8163-3dd79fc779df",
    externalUrl: "https://play.famobi.com/slope"
  },
  {
    slug: "cookie-clicker",
    title: "Cookie Clicker",
    description:
      "Bake an absurd amount of cookies, unlock upgrades, and watch the numbers go wild.",
    category: "idle",
    tags: ["idle", "incremental", "clicker"],
    iframeSrc: "https://orteil.dashnet.org/cookieclicker/",
    externalUrl: "https://orteil.dashnet.org/cookieclicker/"
  },
  {
    slug: "retro-bowl",
    title: "Retro Bowl",
    description: "Draft stars, call the plays, and lead your team to the Retro Bowl title.",
    category: "sports",
    tags: ["football", "retro", "sports"],
    iframeSrc: "https://www.addictinggames.com/embed/html5-games/24370",
    externalUrl: "https://www.addictinggames.com/sports/retro-bowl"
  },
  {
    slug: "drift-hunters",
    title: "Drift Hunters",
    description: "Style out drifts, tune your ride, and conquer slick tracks in glorious 3D.",
    category: "arcade",
    tags: ["cars", "drifting", "3d"],
    iframeSrc: "https://games.cdn.famobi.com/html5games/d/drift-hunters/v180/?fg_domain=play.famobi.com&fg_aid=A1000-1",
    externalUrl: "https://play.famobi.com/drift-hunters"
  },
  {
    slug: "2048",
    title: "2048",
    description: "Swipe tiles, merge numbers, and chase that elusive 2048 tile.",
    category: "puzzle",
    tags: ["logic", "numbers", "brain"],
    iframeSrc: "https://play2048.co/",
    externalUrl: "https://play2048.co/"
  },
  {
    slug: "wordle",
    title: "Wordle",
    description:
      "Guess the five-letter word in six tries. It’s the viral daily brain teaser we all know.",
    category: "puzzle",
    tags: ["word", "daily", "logic"],
    iframeSrc: "https://www.nytimes.com/games/wordle/index.html",
    externalUrl: "https://www.nytimes.com/games/wordle/index.html"
  },
  {
    slug: "krunker",
    title: "Krunker",
    description: "Jump into a fast-paced FPS lobby with friends and outgun the competition.",
    category: "multiplayer",
    tags: ["fps", "shooter", "competitive"],
    iframeSrc: "https://krunker.io/",
    externalUrl: "https://krunker.io/"
  },
  {
    slug: "tunnel-rush",
    title: "Tunnel Rush",
    description: "Dash through a kaleidoscopic tunnel at breakneck speed while dodging obstacles.",
    category: "endless",
    tags: ["reflex", "speed", "3d"],
    iframeSrc: "https://games.cdn.famobi.com/html5games/t/tunnel-rush/v180/?fg_domain=play.famobi.com&fg_aid=A1000-1",
    externalUrl: "https://play.famobi.com/tunnel-rush"
  },
  {
    slug: "chess",
    title: "Chess",
    description: "Challenge the AI or a friend in the timeless strategy game of kings and queens.",
    category: "puzzle",
    tags: ["board", "strategy", "multiplayer"],
    iframeSrc: "https://www.chess.com/play/computer",
    externalUrl: "https://www.chess.com/play/computer"
  },
  {
    slug: "tetris",
    title: "Tetris",
    description: "Arrange falling tetrominoes and clear lines in the ultimate retro challenge.",
    category: "retro",
    tags: ["retro", "arcade", "puzzle"],
    iframeSrc: "https://tetris.com/play-tetris",
    externalUrl: "https://tetris.com/play-tetris"
  }
];

export const categories = [
  { id: "all", label: "All games" },
  { id: "endless", label: "Endless" },
  { id: "idle", label: "Idle" },
  { id: "puzzle", label: "Puzzle" },
  { id: "arcade", label: "Arcade" },
  { id: "retro", label: "Retro" },
  { id: "multiplayer", label: "Multiplayer" },
  { id: "sports", label: "Sports" }
] as const;
