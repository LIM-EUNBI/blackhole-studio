import Link from "next/link";
import { GameList } from "@/components/game-list";
import { siteConfig } from "@/data/site";

const values = [
  ["CREATIVITY", "새로운 시선에서 시작하는 아이디어."],
  ["EXPERIENCE", "사용자가 직접 경험하는 특별한 재미."],
  ["INNOVATION", "익숙한 방식에서 벗어난 새로운 시도."],
];

export default function Home() {
  return <main id="content">
    <section className="hero" aria-labelledby="hero-title">
      <div className="eyebrow">INDEPENDENT GAME STUDIO <span>SEOUL · KOREA</span></div>
      <h1 id="hero-title">NEW WAYS<br/><span>TO PLAY.</span></h1>
      <div className="hero-bottom">
        <p className="hero-korean">일상 속, 새로운 재미.</p>
        <div><p>익숙한 일상을 특별하게 만드는 게임.<br/>우리는 새로운 즐거움을 만들어갑니다.</p><Link className="cta" href="#games">EXPLORE OUR GAMES</Link></div>
      </div>
      <div className="orbit" aria-hidden="true"><i /><i /></div>
    </section>

    <section className="section games" id="games" aria-labelledby="games-title">
      <div className="section-heading"><span className="section-index">PROJECTS</span><div><h2 id="games-title">OUR GAMES</h2><p>작은 아이디어, 새로운 세계.</p></div></div>
      <GameList />
    </section>

    <section className="section about" id="studio" aria-labelledby="about-title">
      <div className="section-heading"><span className="section-index">STUDIO</span><h2 id="about-title">PLAY<br/>DIFFERENT.</h2></div>
      <div className="about-copy"><p className="lead">익숙한 일상에<br/>작은 즐거움을 더합니다.</p><p>블랙홀 스튜디오는 새로운 시선과 자유로운 상상력을 바탕으로, 기존의 틀에 얽매이지 않는 게임을 만들어갑니다. 누구나 쉽게 즐길 수 있지만, 오래 기억에 남는 경험을 추구합니다.</p></div>
      <div className="values">{values.map(([title, copy]) => <div key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div>
    </section>

    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <span className="section-index">CONTACT</span>
      <h2 id="contact-title">LET&apos;S PLAY<br/><em>SOMETHING NEW.</em></h2>
      {siteConfig.email ? <a className="cta" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <p>스튜디오 및 게임 관련 문의 채널을 준비하고 있습니다.</p>}
    </section>
  </main>;
}
