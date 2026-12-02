import Link from "next/link";
import { games } from "@/data/games";

export function GameList() {
  return <div className="game-list">
    {games.map((game) => (
      <article className="game-row" key={game.slug} style={{ "--accent": game.accent } as React.CSSProperties}>
        <div className="game-number">{game.index}</div>
        <div className="game-copy">
          <div className="game-meta"><span>{game.status}</span><span>{game.platform ?? game.genre}</span></div>
          <h3>{game.title}</h3>
          <p className="game-korean">{game.koreanTitle}</p>
          <p>{game.tagline}</p>
        </div>
        {game.slug === "petworld" ? (
          <Link className="text-link" href={`/games/${game.slug}/`} aria-label="펫월드 소개 보기">
            VIEW PROJECT
          </Link>
        ) : (
          <span className="project-coming-soon" aria-label={`${game.koreanTitle} 프로젝트 준비 중`}>
            준비중입니다
          </span>
        )}
      </article>
    ))}
  </div>;
}
