import { describe, expect, it } from "vitest";

import { enemyTypeLabel } from "../../../src/lib/takover/koEnemyType.js";

describe("enemyTypeLabel", () => {
  it("keeps the wiki's English outside the Korean UI", () => {
    expect(enemyTypeLabel("Heavy Ranged", "en")).toBe("Heavy Ranged");
    expect(enemyTypeLabel("Heavy Ranged", "de")).toBe("Heavy Ranged");
  });

  it("translates single roles and phrases", () => {
    expect(enemyTypeLabel("Ranged", "ko")).toBe("원거리");
    expect(enemyTypeLabel("Field Boss", "ko")).toBe("필드 보스");
    expect(enemyTypeLabel("Heavy Ranged", "ko")).toBe("중장 원거리");
  });

  it("splits combined roles on slashes, commas and 'and'", () => {
    expect(enemyTypeLabel("Ranged / Melee / Support", "ko")).toBe("원거리 / 근접 / 지원");
    expect(enemyTypeLabel("Ranged/Melee", "ko")).toBe("원거리 / 근접");
    expect(enemyTypeLabel("Melee and Ranged", "ko")).toBe("근접 / 원거리");
    expect(enemyTypeLabel("Transport, Emplacement", "ko")).toBe("수송 / 고정 포대");
  });

  it("leaves a part it cannot translate in English", () => {
    expect(enemyTypeLabel("?", "ko")).toBe("?");
    expect(enemyTypeLabel("Ranged / Overseer", "ko")).toBe("원거리 / Overseer");
  });
});
