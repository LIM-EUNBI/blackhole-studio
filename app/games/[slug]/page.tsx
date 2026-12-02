import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getGame } from "@/data/games";
import { siteConfig } from "@/data/site";

export function generateStaticParams() { return games.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const game = getGame((await params).slug);
  return game ? { title: game.title, description: game.description } : {};
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const game = getGame((await params).slug);
  if (!game) notFound();
  return <main id="content" className="game-detail" style={{ "--accent": game.accent } as React.CSSProperties}>
    <section className="detail-hero">
      <Link className="back-link" href="/#games">ALL GAMES</Link>
      <div className="detail-status"><span>{game.index}</span><span>{game.status}</span></div>
      <h1>{game.title}</h1><p className="detail-korean">{game.koreanTitle}</p>
      <div className="detail-tags"><span>{game.genre}</span>{game.platform && <span>{game.platform}</span>}</div>
    </section>
    <section className="detail-body">
      <div><span className="section-index">ABOUT THE GAME</span><h2>{game.tagline}</h2></div>
      <div className="detail-description"><p>{game.longDescription}</p><ul>{game.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
    </section>
    <section className="project-facts">
      <h2>PROJECT INFORMATION</h2>
      <dl>
        <div><dt>개발 상태</dt><dd>{game.status}</dd></div>
        <div><dt>개발 및 운영</dt><dd>블랙홀 스튜디오</dd></div>
        <div><dt>장르</dt><dd>{game.genre}</dd></div>
        {game.platform && <div><dt>플랫폼</dt><dd>{game.platform}</dd></div>}
        {game.slug === "petworld" && <div><dt>공식 카카오톡 채널명</dt><dd>펫월드</dd></div>}
      </dl>
      {game.slug === "petworld" && (siteConfig.kakaoChannelUrl ? <a className="cta" href={siteConfig.kakaoChannelUrl} target="_blank" rel="noreferrer">KAKAO CHANNEL</a> : <p className="pending-note">공식 카카오톡 채널 링크는 확인 후 공개됩니다.</p>)}
    </section>
  </main>;
}
