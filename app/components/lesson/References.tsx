import type { LessonSection } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

export default function References({ section }: { section?: LessonSection }) {
  const hasReferences = Boolean(section?.items.length || section?.paragraphs.length);
  return <section className="lesson-section lesson-references" aria-labelledby="references-title"><div className="lesson-section-heading"><span>08 · Further reading</span><h2 id="references-title">References</h2></div>{hasReferences ? <MarkdownRenderer section={section} /> : <p className="references-note">Reference annotations have not yet been added to this lesson record.</p>}</section>;
}