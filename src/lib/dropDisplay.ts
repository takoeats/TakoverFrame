/** Shared rendering of a drop row's rarity and chance, so the Wiki table, the
 *  enemy panel and the acquisition list stay in one vocabulary. */

import type { MessageKey, Translator } from "./i18n.js";

const RARITY_COLOUR: Record<string, string> = {
  Common: "var(--rarity-common)",
  Uncommon: "var(--rarity-uncommon)",
  Rare: "var(--rarity-rare)",
  // Only relic and bounty tables spell this one, and it shares the rare colour.
  Legendary: "var(--rarity-rare)",
};

/** Muted for anything the drop tables spell in a way this list does not know. */
export function dropRarityColour(rarity: string): string {
  return RARITY_COLOUR[rarity] ?? "var(--text-muted)";
}

const RARITY_KEY: Record<string, MessageKey> = {
  Common: "overlay.reward.rarity.common",
  Uncommon: "overlay.reward.rarity.uncommon",
  Rare: "overlay.reward.rarity.rare",
  Legendary: "overlay.reward.rarity.legendary",
};

/** The tables' own spelling for a rarity the catalogue does not carry. */
export function rarityLabel(rarity: string, tr: Translator): string {
  const key = RARITY_KEY[rarity];
  return key ? tr(key) : rarity;
}

/** Drop chances carry up to two decimals upstream; trailing zeroes are dropped. */
export function formatDropChance(chance: number | null): string {
  if (chance === null || !Number.isFinite(chance)) return "";
  return `${Math.round(chance * 100) / 100}%`;
}
