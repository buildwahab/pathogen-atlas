import Link from "next/link";

import { pathogens } from "@/data/pathogens";

export default function NotesPage() {
  return (
    <main className="notes-page">
      <header className="notes-header">
        <Link className="notes-brand" href="/">
          <span className="notes-brand-orb" aria-hidden="true" />
          <span>
            <strong>Pathogen Atlas</strong>
            <small>Field notes</small>
          </span>
        </Link>
        <Link className="notes-back" href="/">
          Back to atlas
        </Link>
      </header>

      <section className="notes-intro" aria-labelledby="notes-title">
        <p className="notes-eyebrow">Study aids</p>
        <h1 id="notes-title">Your notes</h1>
        <p>
          Personal notes will live here. Until then, jump into a lesson and
          capture key facts as you explore each pathogen.
        </p>
      </section>

      <section className="notes-empty panel-card" aria-labelledby="notes-empty-title">
        <span className="notes-empty-badge">Coming soon</span>
        <h2 id="notes-empty-title">No notes yet</h2>
        <p>
          Note-taking is on the way. Explore a lesson below to continue learning
          while we finish this workspace.
        </p>
        <ul className="notes-pathogen-list">
          {pathogens.slice(0, 4).map((pathogen) => (
            <li key={pathogen.slug}>
              <Link href={`/pathogen/${pathogen.slug}`}>{pathogen.name}</Link>
            </li>
          ))}
        </ul>
        <Link className="notes-cta" href="/library">
          Browse full library
        </Link>
      </section>
    </main>
  );
}
