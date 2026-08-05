import type { TimelineEntry } from "@/lib/lesson-content";

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return <section className="lesson-section" aria-labelledby="timeline-title"><div className="lesson-section-heading"><span>06 · History</span><h2 id="timeline-title">Timeline</h2><p>Defining moments in research, discovery, and public health.</p></div><ol className="lesson-timeline">{entries.map((entry, index) => <li key={`${entry.date}-${index}`}><span className="timeline-marker" /><time>{entry.date}</time><p>{entry.description}</p></li>)}</ol></section>;
}