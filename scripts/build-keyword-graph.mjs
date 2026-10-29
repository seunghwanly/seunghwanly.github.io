/**
 * Builds lib/keyword-graph.ts from the Obsidian knowledge graph.
 *
 * Keywords are the notes under 회사·서비스·영역·기술·원칙. Two keywords are
 * linked when the same 경험 mentions both, either in the 경험 note itself or
 * in one of its 흐름 notes, and the link weighs how many 경험 share them.
 * 지원·자료·참조 never leave the vault.
 *
 *   node scripts/build-keyword-graph.mjs [vault/지식그래프]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const graphDir =
  process.argv[2] ??
  path.join(homedir(), "Documents/__obsidian_resume/resume/지식그래프");

/** Vault folder → the group key the site uses. */
const groups = {
  원칙: "principle",
  영역: "area",
  회사: "company",
  서비스: "service",
  기술: "tech",
};

function notes(dir) {
  return readdirSync(path.join(graphDir, dir), { recursive: true })
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({
      name: path.basename(file, ".md"),
      text: readFileSync(path.join(graphDir, dir, file), "utf8"),
    }));
}

function links(text) {
  return [...text.matchAll(/\[\[([^\]|#]+)/g)].map((match) => match[1].trim());
}

const group = new Map();
for (const [dir, key] of Object.entries(groups)) {
  for (const { name } of notes(dir)) group.set(name, key);
}

/** 경험 name → the keywords it touches. */
const experiences = new Map();
const touch = (experience, text) => {
  const set = experiences.get(experience) ?? new Set();
  for (const link of links(text)) if (group.has(link)) set.add(link);
  experiences.set(experience, set);
};

for (const { name, text } of notes("경험")) touch(name, text);
for (const { text } of notes("흐름")) {
  const owner = text.match(/^경험:\s*"\[\[([^\]|]+)/m)?.[1];
  if (owner) touch(owner, text);
}

const weight = new Map();
const edges = new Map();
for (const keywords of experiences.values()) {
  const list = [...keywords].sort();
  for (const keyword of list) weight.set(keyword, (weight.get(keyword) ?? 0) + 1);
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const key = `${list[i]}\u0000${list[j]}`;
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
  }
}

const nodes = [...weight]
  .sort((a, b) => b[1] - a[1])
  .map(([id, count]) => ({ id, group: group.get(id), weight: count }));

const output = {
  nodes,
  links: [...edges].map(([key, count]) => {
    const [source, target] = key.split("\u0000");
    return { source, target, weight: count };
  }),
};

const file = path.join(projectRoot, "lib/keyword-graph.ts");
writeFileSync(
  file,
  `/**
 * 생성된 파일입니다. 직접 고치지 말고 \`node scripts/build-keyword-graph.mjs\` 를 다시 돌리세요.
 * 원천: Obsidian 볼트 \`지식그래프/\` (회사·서비스·영역·기술·원칙 × 경험)
 */
import type { KeywordGraph } from "./schema.dto";

export const keywordGraph: KeywordGraph = ${JSON.stringify(output, null, 2)};
`,
);

console.log(
  `${nodes.length} keywords, ${output.links.length} links from ${experiences.size} experiences → ${path.relative(projectRoot, file)}`,
);
