import { readFile } from "node:fs/promises";
import path from "node:path";

export type LessonFrontmatter = {
  id: string;
  name: string;
  family: string;
  genome: string;
  size: string;
  host: string;
  transmission: string;
  discovery: string;
  model: string;
};

export type LessonSection = {
  paragraphs: string[];
  items: string[];
};

export type TimelineEntry = {
  date: string;
  description: string;
};

export type LessonContent = {
  frontmatter: LessonFrontmatter;
  sections: Record<string, LessonSection>;
  timeline: TimelineEntry[];
};

const REQUIRED_FIELDS: Array<keyof LessonFrontmatter> = [
  "id",
  "name",
  "family",
  "genome",
  "size",
  "host",
  "transmission",
  "discovery",
  "model",
];

function parseFrontmatter(source: string) {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);

  if (!match) {
    throw new Error("Lesson markdown is missing frontmatter.");
  }

  const values = Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.match(/^([\w-]+):\s*(.*)$/))
      .filter((entry): entry is RegExpMatchArray => Boolean(entry))
      .map((entry) => [entry[1], entry[2].trim()]),
  );

  for (const field of REQUIRED_FIELDS) {
    if (!values[field]) {
      throw new Error(`Lesson markdown is missing the “${field}” field.`);
    }
  }

  return {
    body: source.slice(match[0].length),
    frontmatter: values as LessonFrontmatter,
  };
}

function parseSections(body: string) {
  const sections: Record<string, LessonSection> = {};
  let currentHeading = "";

  for (const block of body.split(/\n\s*\n/)) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const heading = trimmed.match(/^#\s+(.+)$/);
    if (heading) {
      currentHeading = heading[1].trim().toLowerCase();
      sections[currentHeading] = { paragraphs: [], items: [] };
      continue;
    }

    if (!currentHeading) continue;

    const lines = trimmed.split("\n");
    if (lines.every((line) => /^[-*]\s+/.test(line))) {
      sections[currentHeading].items.push(
        ...lines.map((line) => line.replace(/^[-*]\s+/, "").trim()),
      );
    } else {
      sections[currentHeading].paragraphs.push(
        lines.map((line) => line.trim()).join(" "),
      );
    }
  }

  return sections;
}

export function parseLessonMarkdown(source: string): LessonContent {
  const { body, frontmatter } = parseFrontmatter(source);
  const sections = parseSections(body);
  const timeline = (sections.timeline?.items ?? []).map((item) => {
    const match = item.match(/^\*\*(.+?):\*\*\s*(.*)$/);
    return match
      ? { date: match[1], description: match[2] }
      : { date: "Milestone", description: item };
  });

  return { frontmatter, sections, timeline };
}

export async function getLessonContent(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  const markdownPath = path.join(process.cwd(), "..", "docs", "virus-data", `${slug}.md`);

  try {
    return parseLessonMarkdown(await readFile(markdownPath, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}