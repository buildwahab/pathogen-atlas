import Image from "next/image";
import Link from "next/link";

import type { PathogenMetadata } from "@/data/pathogens";
import type { LessonContent } from "@/lib/lesson-content";

export default function Hero({ lesson, pathogen }: { lesson: LessonContent; pathogen: PathogenMetadata }) {
  const quickFacts = lesson.sections["key facts"]?.items.slice(0, 3) ?? [];

  return (
    <header className="lesson-hero">
      <nav aria-label="Breadcrumb" className="lesson-breadcrumb">
        <Link href="/">Atlas</Link><span aria-hidden="true">/</span><span>Pathogens</span><span aria-hidden="true">/</span><span aria-current="page">{pathogen.name}</span>
      </nav>
      <div className="lesson-hero-grid">
        <div className="lesson-hero-copy">
          <span className="lesson-kicker">Detailed lesson · {pathogen.category}</span>
          <h1>{pathogen.name}</h1>
          <p className="lesson-scientific">{lesson.frontmatter.name}</p>
          <p className="lesson-deck">{pathogen.description}</p>
          <div className="lesson-hero-pills">
            <span><small>Family</small>{lesson.frontmatter.family}</span>
            <span><small>Genome</small>{lesson.frontmatter.genome}</span>
          </div>
        </div>
        <div className="lesson-hero-portrait" aria-hidden="true">
          <span className="lesson-orbit lesson-orbit-one" />
          <span className="lesson-orbit lesson-orbit-two" />
          <Image alt="" height={360} priority src={`/assets/images/renders/${pathogen.image}`} width={360} />
        </div>
      </div>
      {quickFacts.length ? <div className="lesson-quick-facts">{quickFacts.map((fact, index) => <div key={fact}><span>0{index + 1}</span><p>{fact}</p></div>)}</div> : null}
    </header>
  );
}