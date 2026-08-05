import type { ReactNode } from "react";

import type { LessonSection } from "@/lib/lesson-content";

function renderInline(markdown: string): ReactNode[] {
  const pattern = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(markdown))) {
    if (match.index > cursor) nodes.push(markdown.slice(cursor, match.index));

    if (match[2] && match[3]) {
      nodes.push(
        <a href={match[3]} key={`${match.index}-${match[3]}`} rel="noreferrer" target="_blank">
          {match[2]}
        </a>,
      );
    } else if (match[4]) {
      nodes.push(<strong key={`${match.index}-strong`}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(<em key={`${match.index}-em`}>{match[5]}</em>);
    }

    cursor = pattern.lastIndex;
  }

  if (cursor < markdown.length) nodes.push(markdown.slice(cursor));
  return nodes;
}

export default function MarkdownRenderer({ section }: { section?: LessonSection }) {
  if (!section) return null;

  return (
    <div className="lesson-markdown">
      {section.paragraphs.map((paragraph, index) => (
        <p key={`${paragraph.slice(0, 28)}-${index}`}>{renderInline(paragraph)}</p>
      ))}
      {section.items.length ? (
        <ul>
          {section.items.map((item, index) => (
            <li key={`${item.slice(0, 28)}-${index}`}>{renderInline(item)}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}