// The wiki's enemy role ("Heavy Ranged", "Support / Summoner") has no entry in
// DE's dictionary, so the Korean UI translates it word by word; every other
// language keeps the wiki's English.

const PHRASES: ReadonlyArray<[string, string]> = [
  ["field boss", "필드 보스"],
  ["grand boss", "대형 보스"],
  ["secret boss", "비밀 보스"],
  ["assault craft", "강습정"],
  ["deployable drone", "배치형 드론"],
  ["deployable bomb", "배치형 폭탄"],
  ["boarding capsule", "강습 캡슐"],
  ["freezing capsule", "냉동 캡슐"],
  ["heavy bomber", "중폭격기"],
  ["enviromental hazard", "환경 위험"],
  ["environmental hazard", "환경 위험"],
];

const WORDS: Readonly<Record<string, string>> = {
  ranged: "원거리",
  melee: "근접",
  boss: "보스",
  heavy: "중장",
  support: "지원",
  interceptor: "요격기",
  specter: "스펙터",
  dropship: "수송선",
  turret: "포탑",
  sniper: "저격수",
  assassin: "암살자",
  assasin: "암살자",
  deployer: "배치형",
  knockdown: "넉다운",
  drone: "드론",
  summoner: "소환사",
  repair: "수리",
  disabler: "무력화",
  transport: "수송",
  emplacement: "고정 포대",
};

function translatePart(part: string): string {
  const lower = part.toLowerCase();
  for (const [phrase, korean] of PHRASES) if (lower === phrase) return korean;
  const words = lower.split(/\s+/).map((word) => WORDS[word]);
  return words.every((word) => word !== undefined) ? words.join(" ") : part;
}

/** Each slash-separated part is translated alone; one the tables never spelled stays English. */
export function enemyTypeLabel(type: string, locale: string): string {
  if (locale !== "ko") return type;
  return type
    .split(/\s*(?:\/|,|\band\b)\s*/)
    .filter((part) => part.length > 0)
    .map(translatePart)
    .join(" / ");
}
