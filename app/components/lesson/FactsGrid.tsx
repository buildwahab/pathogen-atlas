import type { LessonSection } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

export default function FactsGrid({ section }: { section?: LessonSection }) {
  return <section className="lesson-section" aria-labelledby="facts-title"><div className="lesson-section-heading"><span>07 · Curiosities</span><h2 id="facts-title">Interesting facts</h2></div><div className="lesson-facts-grid">{section?.items.map((item, index) => <article key={item}><span>Fact {String(index + 1).padStart(2, "0")}</span><MarkdownRenderer section={{ items: [], paragraphs: [item] }} /></article>)}</div></section>;
}