import { Logo } from "./logo";
import { siteConfig } from "@/data/site";

export function Footer() {
  const businessRows = [
    ["상호명", siteConfig.koreanName],
    ["영문명", siteConfig.name],
    ["대표자", siteConfig.business.representative],
    ["사업자등록번호", siteConfig.business.registrationNumber],
    ["사업장 주소", siteConfig.business.address],
    ["문의 이메일", siteConfig.email],
  ].filter(([, value]) => value);

  return (
    <footer className="footer">
      <div className="footer-top">
        <Logo />
        <p className="footer-statement">펫월드(PET WORLD)는 블랙홀 스튜디오에서 <br/>자체 기획·개발하는 게임 서비스입니다.</p>
      </div>
      <dl className="business-info">
        {businessRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="footer-bottom"><span>© BLACKHOLE STUDIO. ALL RIGHTS RESERVED.</span><span>SEOUL · KOREA</span></div>
    </footer>
  );
}
