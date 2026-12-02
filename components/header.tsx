import Link from "next/link";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" aria-label="BLACKHOLE STUDIO 홈" className="logo-link"><Logo priority /></Link>
      <nav aria-label="주요 메뉴">
        <Link href="/#studio">STUDIO</Link>
        <Link href="/#games">GAMES</Link>
        <Link href="/#contact">CONTACT</Link>
      </nav>
    </header>
  );
}
