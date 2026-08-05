import Image from "next/image";
import Link from "next/link";

import { pathogens } from "@/data/pathogens";

export default function LibraryPage() {
  return (
    <main className="library-page">
      <header className="library-header">
        <Link className="library-brand" href="/">
          <span className="library-brand-orb" aria-hidden="true" />
          <span>
            <strong>Pathogen Atlas</strong>
            <small>Specimen library</small>
          </span>
        </Link>
        <Link className="library-back" href="/">
          Back to atlas
        </Link>
      </header>

      <section className="library-intro" aria-labelledby="library-title">
        <p className="library-eyebrow">Collection</p>
        <h1 id="library-title">Pathogen library</h1>
        <p>
          Browse every specimen in the atlas. Open a detailed lesson to study
          structure, disease, and discovery.
        </p>
      </section>

      <section className="library-grid" aria-label="Pathogen library">
        {pathogens.map((pathogen) => (
          <Link
            className="library-card panel-card"
            href={`/pathogen/${pathogen.slug}`}
            key={pathogen.slug}
          >
            <div className="library-card-media">
              <Image
                alt=""
                height={120}
                src={`/assets/images/renders/${pathogen.image}`}
                width={120}
              />
            </div>
            <div className="library-card-body">
              <span className="library-card-family">{pathogen.family}</span>
              <h2>{pathogen.name}</h2>
              <p>{pathogen.subtitle}</p>
              <span className="library-card-link">
                View lesson <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
