import { siteUrl } from "@/lib/deployment";

export const siteConfig = {
  name: "BLACKHOLE STUDIO",
  koreanName: "블랙홀 스튜디오",
  url: siteUrl,
  email: "ever3622@naver.com",
  kakaoChannelUrl: null as string | null,
  business: {
    representative: "임은비",
    registrationNumber: "891-62-00516",
    address: null as string | null,
  },
};

export const requiredBeforeDeploy = [
  "실제 배포 도메인",
  "대표자명",
  "사업자등록번호",
  "공개할 사업장 주소",
  "문의 이메일",
  "펫월드 공식 카카오톡 채널 URL",
] as const;
