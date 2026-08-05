import type { LessonSection } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

export default function Overview({ section }: { section?: LessonSection }) {
  return <section className="lesson-section lesson-prose-section" aria-labelledby="overview-title"><div className="lesson-section-heading"><span>02 · Context</span><h2 id="overview-title">Overview</h2></div><MarkdownRenderer section={section} /></section>;
}