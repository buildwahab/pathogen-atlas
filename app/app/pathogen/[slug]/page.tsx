import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Classification,
  ContentSection,
  DiseaseInformation,
  FactsGrid,
  Hero,
  LessonViewer,
  Overview,
  References,
  Timeline,
} from "@/components/lesson";
import { pathogens } from "@/data/pathogens";
import { getLessonContent } from "@/lib/lesson-content";

import "./lesson.css";

type LessonPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return pathogens.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pathogen = pathogens.find((entry) => entry.slug === slug);
  const lesson = pathogen ? await getLessonContent(slug) : null;

  if (!pathogen || !lesson) return { title: "Lesson not found · Pathogen Atlas" };

  return {
    title: `${pathogen.name} · Pathogen Atlas`,
    description: `Explore the structure, classification, history, and health impact of ${lesson.frontmatter.name}.`,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const pathogen = pathogens.find((entry) => entry.slug === slug);
  const lesson = pathogen ? await getLessonContent(slug) : null;

  if (!pathogen || !lesson || lesson.frontmatter.id !== pathogen.slug) notFound();

  return (
    <main className="lesson-page" id="top">
      <div className="lesson-topbar">
        <Link className="lesson-brand" href="/" aria-label="Pathogen Atlas home">
          <span className="lesson-brand-mark" aria-hidden="true" />
          <span><strong>Pathogen Atlas</strong><small>Microscopic field notes</small></span>
        </Link>
        <nav aria-label="Lesson sections">
          <a href="#overview-title">Overview</a>
          <a href="#structure-title">Structure</a>
          <a href="#timeline-title">Timeline</a>
        </nav>
        <Link className="lesson-back-link" href="/">Back to atlas <span aria-hidden="true">↗</span></Link>
      </div>

      <Hero lesson={lesson} pathogen={pathogen} />
      <div className="lesson-body">
        <LessonViewer pathogen={pathogen} />
        <Overview section={lesson.sections.overview} />
        <Classification lesson={lesson} />
        <ContentSection chapter="04 · Anatomy" description="The physical architecture and genetic material of the pathogen." id="structure-title" section={lesson.sections.structure} title="Structure" />
        <aside className="lesson-genome-note"><span>Genome note</span><div><h3>{lesson.frontmatter.genome}</h3><MarkdownRendererForGenome lesson={lesson} /></div></aside>
        <DiseaseInformation lesson={lesson} />
        <Timeline entries={lesson.timeline} />
        <FactsGrid section={lesson.sections["interesting facts"]} />
        <References section={lesson.sections.references} />
      </div>
      <footer className="lesson-footer"><Link href="/">Pathogen Atlas</Link><p>Built for curious minds · Evidence-led learning</p><a href="#top">Return to top ↑</a></footer>
    </main>
  );
}

function MarkdownRendererForGenome({ lesson }: { lesson: NonNullable<Awaited<ReturnType<typeof getLessonContent>>> }) {
  const text = lesson.sections.genome?.paragraphs.join(" ");
  return text ? <p>{text}</p> : null;
}