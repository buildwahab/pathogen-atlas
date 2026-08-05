import type { LessonContent } from "@/lib/lesson-content";
import MarkdownRenderer from "./MarkdownRenderer";

const diseaseSections = [
  { key: "transmission", label: "Transmission", tone: "blue" },
  { key: "symptoms", label: "Symptoms", tone: "amber" },
  { key: "prevention", label: "Prevention", tone: "green" },
  { key: "treatment", label: "Treatment", tone: "purple" },
] as const;

export default function DiseaseInformation({ lesson }: { lesson: LessonContent }) {
  return (
    <section className="lesson-section" aria-labelledby="disease-title">
      <div className="lesson-section-heading">
        <span>05 · Health</span>
        <h2 id="disease-title">Disease information</h2>
        <p>Clinical presentation, risk reduction, and approaches to care.</p>
      </div>
      <div className="disease-grid">
        {diseaseSections.map(({ key, label, tone }, index) => (
          <article className={`disease-card disease-card-${tone}`} key={key}>
            <div className="disease-card-number">0{index + 1}</div>
            <h3>{label}</h3>
            <MarkdownRenderer section={lesson.sections[key]} />
          </article>
        ))}
      </div>
    </section>
  );
}