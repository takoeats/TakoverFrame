import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let tmpDir: string;

vi.mock("electron", () => ({
  app: {
    getPath: (name: string) => {
      if (name !== "userData") throw new Error(`unexpected getPath(${name})`);
      return tmpDir;
    },
  },
}));

import { mainMessage, setOverlayLocale } from "../../../ipc/overlayI18n";
import {
  _checkAlertsForTest,
  _resetArbiScheduleForTest,
  _setEntriesForTest,
  initArbiSchedule,
  setOccurrenceAlert,
  shutdownArbiSchedule,
} from "../../../services/arbiSchedule";
import type { ArbiScheduleEntry } from "../../../config/shared/arbiScheduleTypes";

function entry(epochMs: number): ArbiScheduleEntry {
  return {
    epochMs,
    nodeId: "SolNode149",
    node: "Casta (Ceres)",
    mission: "Defense",
    faction: "Grineer",
  };
}

afterEach(() => {
  setOverlayLocale("en");
});

describe("mainMessage placeholders", () => {
  it("fills named placeholders and leaves unknown ones visible", () => {
    expect(mainMessage("world.notify.baroAt", "", { location: "Strata Relay" })).toBe(
      "Now available at Strata Relay.",
    );
    expect(mainMessage("world.notify.cycleTitle", "", {})).toBe("{place} Cycle");
  });

  it("reads the Korean catalogue once the UI language is Korean", () => {
    setOverlayLocale("ko");
    expect(mainMessage("world.notify.baroArrived", "")).toBe("바로 키'티어 도착");
    expect(mainMessage("world.notify.inMinutes", "", { state: "밤", mins: 3 })).toBe(
      "약 3분 후 밤",
    );
  });
});

describe("arbitration bell text", () => {
  const notify = vi.fn<(title: string, body: string) => void>();

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ko-alert-text-"));
    notify.mockClear();
    _resetArbiScheduleForTest();
    initArbiSchedule({ notify, notificationsEnabled: () => true });
  });

  afterEach(() => {
    shutdownArbiSchedule();
    _resetArbiScheduleForTest();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("keeps upstream's English wording for the English UI", () => {
    const soon = entry(Date.now() + 5 * 60_000);
    _setEntriesForTest([soon], Date.now());
    setOccurrenceAlert(`${soon.epochMs}:${soon.nodeId}`, true);
    _checkAlertsForTest();
    expect(notify).toHaveBeenCalledWith(
      "Arbitration Alert",
      "Defense on Casta (Ceres) vs Grineer - starts in ~5 min.",
    );
  });

  it("writes the Korean bell from the catalogue", () => {
    setOverlayLocale("ko");
    const soon = entry(Date.now() + 5 * 60_000);
    _setEntriesForTest([soon], Date.now());
    setOccurrenceAlert(`${soon.epochMs}:${soon.nodeId}`, true);
    _checkAlertsForTest();
    expect(notify).toHaveBeenCalledWith(
      "중재 알림",
      "Casta (Ceres) Defense · Grineer · 약 5분 후 시작",
    );
  });
});
