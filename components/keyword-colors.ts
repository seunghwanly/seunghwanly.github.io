import type { KeywordGroup } from "@/lib/schema.dto";

/**
 * One colour per group, all bright enough to read on the night sky. Kept out
 * of the client graph so the server-rendered legend can read the values.
 */
export const groupColors: Record<KeywordGroup, string> = {
  principle: "255,179,217",
  area: "127,227,224",
  company: "207,219,125",
  service: "191,251,184",
  tech: "189,226,255",
};
