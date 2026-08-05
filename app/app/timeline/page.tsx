import Link from "next/link";
import { pathogens } from "../../data/pathogens";
import styles from "./timeline.module.css";

const chronologicalPathogens = [...pathogens].sort(
  (first, second) => Number(first.discovery) - Number(second.discovery),
);

export default function TimelinePage() {
  return (
    <main className={`timeline-page ${styles.page}`}>
      <header className={styles.header}>
        <Link className={styles.back} href="/">
          <span aria-hidden="true">←</span> Atlas
        </Link>
        <div className={styles.introduction}>
          <p className={styles.eyebrow}>Pathogen Atlas</p>
          <h1>Discovery timeline</h1>
          <p className={styles.intro}>
            Follow the discoveries that shaped our understanding of viruses, from
            early breakthroughs to emerging pathogens.
          </p>
        </div>
      </header>

      <section className={styles.list} aria-label="Pathogen discovery timeline">
        {chronologicalPathogens.map((pathogen, index) => (
          <Link
            className={`${styles.event} ${index % 2 === 0 ? styles.left : styles.right}`}
            href={`/pathogen/${pathogen.slug}`}
            key={pathogen.slug}
          >
            <span className={styles.marker} aria-hidden="true" />
            <article className={styles.card}>
              <div className={styles.cardHeader}>
                <p className={styles.year}>
                  <span className={styles.label}>Discovered</span>
                  <time dateTime={pathogen.discovery}>{pathogen.discovery}</time>
                </p>
                <div className={styles.metadata} aria-label="Pathogen classification">
                  <span>{pathogen.family}</span>
                  <span>{pathogen.type}</span>
                </div>
              </div>
              <h2>{pathogen.name}</h2>
              <p>{pathogen.description}</p>
              <span className={styles.lessonLink}>
                View lesson <span aria-hidden="true">→</span>
              </span>
            </article>
          </Link>
        ))}
      </section>
    </main>
  );
}