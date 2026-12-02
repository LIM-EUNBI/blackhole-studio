export type Game = {
  slug: "petworld" | "dev-life-simulator";
  index: string;
  title: string;
  koreanTitle: string;
  status: "IN DEVELOPMENT";
  platform?: string;
  genre: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  accent: string;
};

export const games: Game[] = [
  {
    slug: "petworld",
    index: "01",
    title: "PET WORLD",
    koreanTitle: "펫월드",
    status: "IN DEVELOPMENT",
    platform: "KakaoTalk",
    genre: "Virtual Pet / Simulation",
    tagline: "일상 속에서 함께하는\n나만의 펫.",
    description: "카카오톡에서 펫을 키우고, 성장시키고, 진화시키며 다양한 즐거움을 경험하는 펫 육성 게임입니다.",
    longDescription: "펫월드는 익숙한 카카오톡 안에서 나만의 펫과 일상을 함께하는 가상 펫 시뮬레이션입니다.\n돌보고 성장시키는 과정에서 새로운 모습과 이야기를 발견하도록 기획하고 있습니다.",
    features: ["카카오톡에서 만나는 나만의 펫", "성장과 진화로 이어지는 육성 경험", "일상에 자연스럽게 스며드는 플레이"],
    accent: "#49eb94",
  },
  {
    slug: "dev-life-simulator",
    index: "02",
    title: "DEV LIFE SIMULATOR",
    koreanTitle: "개발자 키우기",
    status: "IN DEVELOPMENT",
    genre: "Simulation / Strategy",
    tagline: "개발자로 살아남기 위한 특별한 이야기.",
    description: "AGI 시대, 인간 개발자가 살아남기 위해 성장하고 선택하는 과정을 유쾌하게 풀어낸 게임입니다.",
    longDescription: "빠르게 변화하는 시대를 배경으로 한 시뮬레이션·전략 게임입니다. 플레이어는 인간 개발자로서 능력을 키우고 중요한 선택을 거치며 자신만의 생존 이야기를 만들어갑니다.",
    features: ["선택이 만드는 개발자의 성장", "AGI 시대를 바라보는 유쾌한 시선", "시뮬레이션과 전략의 결합"],
    accent: "#b9a7ff",
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}
