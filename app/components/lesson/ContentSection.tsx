import type { LessonSection } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

export default function ContentSection({
  chapter,
  description,
  id,
  section,
  title,
}: {
  chapter: string;
  description?: string;
  id: string;
  section?: LessonSection;
  title: string;
}) {
  return (
    <section className="lesson-section lesson-prose-section" aria-labelledby={id}>
      <div className="lesson-section-heading">
        <span>{chapter}</span>
        <h2 id={id}>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      <MarkdownRenderer section={section} />
    </section>
  );
}