import type { LessonContent } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

export default function Classification({ lesson }: { lesson: LessonContent }) {
  const fields = [
    ["Family", lesson.frontmatter.family], ["Genome", lesson.frontmatter.genome],
    ["Host", lesson.frontmatter.host], ["Size", lesson.frontmatter.size],
    ["Discovery", lesson.frontmatter.discovery], ["Transmission", lesson.frontmatter.transmission],
  ];
  return <section className="lesson-section" aria-labelledby="classification-title"><div className="lesson-section-heading"><span>03 · Taxonomy</span><h2 id="classification-title">Classification</h2></div><div className="classification-layout"><MarkdownRenderer section={lesson.sections.classification} /><dl className="classification-grid">{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div></section>;
}