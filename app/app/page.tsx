"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";

import { ModelViewer } from "@/components/3d";
import { pathogenByName, pathogens, type PathogenMetadata } from "@/data/pathogens";

type IconName =
  | "book"
  | "check"
  | "chevron"
  | "circle"
  | "clipboard"
  | "close"
  | "compare"
  | "cube"
  | "expand"
  | "flask"
  | "globe"
  | "home"
  | "library"
  | "map"
  | "menu"
  | "note"
  | "play"
  | "plus"
  | "rotate"
  | "search"
  | "settings"
  | "spark"
  | "timeline"
  | "xray";

const railItems: { label: string; icon: IconName; active?: boolean; href?: string }[] = [
  { label: "Home", icon: "home", href: "/" },
  { label: "Explore", icon: "spark", active: true, href: "/" },
  { label: "Compare", icon: "compare", href: "/compare" },
  { label: "Timeline", icon: "timeline", href: "/timeline" },
  { label: "Library", icon: "library", href: "/library" },
  { label: "Quizzes", icon: "check", href: "/quiz" },
  { label: "Notes", icon: "note", href: "/notes" },
];

const learningCards = [
  { title: "Electron Microscopy", subtitle: "Real virus imagery", color: "lavender", category: "electron-microscopy" },
  { title: "Infection Process", subtitle: "How it enters cells", color: "coral", category: "infection-process" },
  { title: "Genome Structure", subtitle: "RNA genome organization", color: "teal", category: "genome-structure" },
  { title: "Transmission", subtitle: "Spread and infection", color: "amber", category: "transmission" },
  { title: "Timeline", subtitle: "Key events & outbreaks", color: "blue", category: "timeline" },
  { title: "Global Impact", subtitle: "Worldwide cases", color: "red", category: "global-impact" },
];

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "home": return <svg {...common}><path d="m3.5 10.7 8.5-7 8.5 7"/><path d="M5.5 9.8v9.7h5v-5.1h3v5.1h5V9.8"/></svg>;
    case "spark": return <svg {...common}><circle cx="12" cy="12" r="6.7"/><path d="M12 5.3v-2M12 20.7v-2M5.3 12h-2M20.7 12h-2M7.3 7.3 5.9 5.9M18.1 18.1l-1.4-1.4M16.7 7.3l1.4-1.4M7.3 16.7l-1.4 1.4"/></svg>;
    case "compare": return <svg {...common}><circle cx="8" cy="12" r="5.5"/><circle cx="16" cy="12" r="5.5"/><path d="M8 9.5v5M5.5 12h5"/></svg>;
    case "timeline": return <svg {...common}><path d="M5 4.5v15M5 12h13.5M15 7.5h3.5V4M15 16.5h3.5V20"/><circle cx="5" cy="12" r="2"/></svg>;
    case "library": return <svg {...common}><path d="M5 4.5h11.5a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z"/><path d="M7 19.5V6.4a2 2 0 0 1 2-1.9M10 8.5h5M10 12h5"/></svg>;
    case "check": return <svg {...common}><path d="M5.3 5.3h13.4v13.4H5.3z"/><path d="m8.2 12 2.2 2.2 5-5"/></svg>;
    case "note": return <svg {...common}><path d="M6 3.8h9l3 3v13.4H6z"/><path d="M14.7 3.8v4h3.2M9 12h5M9 15.5h3"/></svg>;
    case "settings": return <svg {...common}><path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"/><path d="m19.2 13.8 1.4 1.1-1.6 2.8-1.7-.7a7.7 7.7 0 0 1-2 1.1l-.3 1.8h-3.2l-.3-1.8a7.7 7.7 0 0 1-2-1.1l-1.7.7-1.6-2.8 1.4-1.1a7.2 7.2 0 0 1 0-2.3L6.2 10l1.6-2.8 1.7.7a7.7 7.7 0 0 1 2-1.1l.3-1.8H15l.3 1.8a7.7 7.7 0 0 1 2 1.1l1.7-.7 1.6 2.8-1.4 1.1a7.2 7.2 0 0 1 0 2.3Z"/></svg>;
    case "search": return <svg {...common}><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>;
    case "book": return <svg {...common}><path d="M4.5 5.5a2 2 0 0 1 2-2h5.5v16H6.5a2 2 0 0 0-2 2zM12 3.5h5.5a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H12"/></svg>;
    case "clipboard": return <svg {...common}><path d="M8 5.5h8a2 2 0 0 1 2 2v12H6v-12a2 2 0 0 1 2-2Z"/><path d="M9 5.5V4h6v1.5M9 10h6M9 13.5h4"/></svg>;
    case "close": return <svg {...common}><path d="m6 6 12 12M18 6 6 18"/></svg>;
    case "cube": return <svg {...common}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4.3 7.7 7.7 4.4 7.7-4.4M12 12.1V21"/></svg>;
    case "globe": return <svg {...common}><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5a13 13 0 0 1 0 17M12 3.5a13 13 0 0 0 0 17"/></svg>;
    case "flask": return <svg {...common}><path d="M9 3.5h6M10 3.5v5l-5.5 9.2a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 8.5v-5"/><path d="M7 16h10"/></svg>;
    case "map": return <svg {...common}><path d="m3.5 5.5 5-2 7 2 5-2v15l-5 2-7-2-5 2zM8.5 3.8v14.5M15.5 5.8v14.5"/></svg>;
    case "rotate": return <svg {...common}><path d="M4 10a8 8 0 0 1 13.4-4.9L20 7.5M20 4v3.5h-3.5M20 14a8 8 0 0 1-13.4 4.9L4 16.5M4 20v-3.5h3.5"/></svg>;
    case "xray": return <svg {...common}><path d="M5 5h14v14H5z"/><path d="M9 5v14M15 5v14M5 12h14"/></svg>;
    case "expand": return <svg {...common}><path d="M8.5 4.5h-4v4M15.5 4.5h4v4M8.5 19.5h-4v-4M15.5 19.5h4v-4"/></svg>;
    case "plus": return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case "play": return <svg {...common} fill="currentColor" stroke="none"><path d="m8 5 10 7-10 7z"/></svg>;
    case "chevron": return <svg {...common}><path d="m9 6 6 6-6 6"/></svg>;
    case "circle": return <svg {...common}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>;
    case "menu": return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  }
}

function SpecimenIllustration({
  pathogen,
  xRayMode,
}: {
  pathogen: PathogenMetadata;
  xRayMode: boolean;
}) {
  return (
    <div className="specimen-stage" aria-label={`Interactive ${pathogen.name} specimen visual`}>
      <div className="halo halo-one" aria-hidden="true" />
      <div className="halo halo-two" aria-hidden="true" />
      {/* Combined unit: 3D model stacked on the stage circle — scales as one. */}
      <div className="specimen-stage-stack">
        <div className="specimen-model-wrap">
          <ModelViewer
            ariaLabel={`Interactive 3D ${pathogen.name} model`}
            className="specimen-image"
            framing="centered"
            model={pathogen.model}
            xRayMode={xRayMode}
          />
        </div>
        <div className="specimen-pedestal" aria-hidden="true">
          <span className="specimen-pedestal-glow" />
          <span className="specimen-pedestal-ring" />
        </div>
      </div>
    </div>
  );
}

const EducationalAsset = memo(function EducationalAsset({ category, imageUnavailable, onUnavailable, pathogenSlug, title }: { category: string; imageUnavailable: boolean; onUnavailable: () => void; pathogenSlug: string; title: string }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const assetPath = `/assets/images/${category}/${pathogenSlug}.webp`;

  return (
    <div className={`graphic educational-asset ${imageLoaded ? "educational-asset-loaded" : ""} ${imageUnavailable ? "educational-asset-missing" : ""}`}>
      {imageUnavailable ? (
        <span>Coming Soon</span>
      ) : (
        <>
          <span aria-hidden="true" className="educational-asset-skeleton" />
          <Image
            alt={`${title} for ${pathogenSlug}`}
            fill
            loading="lazy"
            onError={onUnavailable}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 480px) calc(100vw - 48px), (max-width: 850px) calc(50vw - 34px), (max-width: 1260px) calc(33vw - 30px), 220px"
            src={assetPath}
            unoptimized
          />
        </>
      )}
    </div>
  );
});

type LightboxAsset = {
  category: string;
  pathogenName: string;
  pathogenSlug: string;
  title: string;
};

const LearningCard = memo(function LearningCard({ card, onExpand, pathogenName, pathogenSlug }: { card: (typeof learningCards)[number]; onExpand: (asset: LightboxAsset, trigger: HTMLButtonElement) => void; pathogenName: string; pathogenSlug: string }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const handleUnavailable = useCallback(() => setImageUnavailable(true), []);

  return (
    <article className={`learning-card card-${card.color}`}>
      <div className="learning-heading">
        <span><b>{card.title}</b><small>{card.subtitle}</small></span>
        {!imageUnavailable && (
          <button
            aria-label={`Expand ${card.title} image for ${pathogenName}`}
            className="learning-expand"
            onClick={(event) => onExpand({ category: card.category, pathogenName, pathogenSlug, title: card.title }, event.currentTarget)}
            type="button"
          >
            <Icon name="expand" size={17} />
          </button>
        )}
      </div>
      <EducationalAsset
        category={card.category}
        imageUnavailable={imageUnavailable}
        onUnavailable={handleUnavailable}
        pathogenSlug={pathogenSlug}
        title={card.title}
      />
    </article>
  );
});

function ImageLightbox({ asset, onClose }: { asset: LightboxAsset; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const assetPath = `/assets/images/${asset.category}/${asset.pathogenSlug}.webp`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="image-lightbox" onMouseDown={(event) => event.target === event.currentTarget && onClose()} role="presentation">
      <section aria-labelledby="lightbox-title" aria-modal="true" className="image-lightbox-dialog" role="dialog">
        <header className="image-lightbox-header">
          <div>
            <h2 id="lightbox-title">{asset.title}</h2>
            <p>{asset.pathogenName}</p>
          </div>
          <button aria-label="Close image lightbox" className="image-lightbox-close" onClick={onClose} ref={closeButtonRef} type="button"><Icon name="close" size={20} /></button>
        </header>
        <div className="image-lightbox-media">
          <Image alt={`${asset.title} for ${asset.pathogenName}`} height={900} src={assetPath} unoptimized width={1600} />
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  const [selectedPathogen, setSelectedPathogen] = useState("SARS-CoV-2");
  const [viewMode, setViewMode] = useState<"3D" | "X-Ray">("3D");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightboxAsset, setLightboxAsset] = useState<LightboxAsset | null>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const pathogen = pathogenByName[selectedPathogen] ?? pathogens[0];

  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  const openLightbox = useCallback((asset: LightboxAsset, trigger: HTMLButtonElement) => {
    lightboxTriggerRef.current = trigger;
    setLightboxAsset(asset);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxAsset(null);
    requestAnimationFrame(() => lightboxTriggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileNav();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileNavOpen, closeMobileNav]);

  // Warm the GLB cache in the background so switching viruses feels instant.
  useEffect(() => {
    let cancelled = false;
    const urls = pathogens.map((item) => item.model);

    const preloadAll = async () => {
      if (cancelled) return;
      // Dynamic import keeps the first paint bundle lighter.
      const { preloadModel } = await import("@/components/3d/Model");
      if (cancelled) return;
      urls.forEach((url) => {
        try {
          preloadModel(url);
        } catch {
          // Ignore preload failures — live load will still work.
        }
      });
    };

    const ric = (window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    }).requestIdleCallback;

    let idleId = 0;
    let timeoutId = 0;
    if (typeof ric === "function") {
      idleId = ric(() => {
        void preloadAll();
      }, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(() => {
        void preloadAll();
      }, 600);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback === "function") {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (mobileNavOpen) {
      root.classList.add("nav-open");
    } else {
      root.classList.remove("nav-open");
    }
    return () => root.classList.remove("nav-open");
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!mobileNavOpen) return;

    // Match CSS drawer breakpoint (≤850px): menu + overlay rail.
    const media = window.matchMedia("(max-width: 850px)");
    if (!media.matches) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 850px)");
    const onChange = () => {
      if (!media.matches) closeMobileNav();
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMobileNav]);

  return (
    <main className={`atlas-shell ${mobileNavOpen ? "nav-open" : ""}`}>
      <button
        type="button"
        className={`nav-backdrop${mobileNavOpen ? " is-visible" : ""}`}
        aria-label="Close navigation"
        tabIndex={mobileNavOpen ? 0 : -1}
        onClick={closeMobileNav}
      />
      <aside
        id="primary-nav"
        className={`side-rail ${mobileNavOpen ? "is-open" : ""}`}
        aria-label="Primary navigation"
      >
        <Link className="rail-brand" href="/" aria-label="Pathogen Atlas home" onClick={closeMobileNav}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="#FFF0E7" stroke="#F8DED1" strokeWidth="1" />
              <circle cx="24" cy="24" r="11.5" fill="#F4A090" stroke="#E8785E" strokeWidth="1.2" />
              <circle cx="24" cy="24" r="7" fill="#EC765B" opacity="0.9" />
              <circle cx="24" cy="24" r="3.2" fill="#FFF5F0" opacity="0.85" />
              {/* Spikes around the virion */}
              <g stroke="#E8785E" strokeWidth="1.6" strokeLinecap="round">
                <line x1="24" y1="6" x2="24" y2="12.2" />
                <line x1="24" y1="35.8" x2="24" y2="42" />
                <line x1="6" y1="24" x2="12.2" y2="24" />
                <line x1="35.8" y1="24" x2="42" y2="24" />
                <line x1="11.3" y1="11.3" x2="15.7" y2="15.7" />
                <line x1="32.3" y1="32.3" x2="36.7" y2="36.7" />
                <line x1="36.7" y1="11.3" x2="32.3" y2="15.7" />
                <line x1="15.7" y1="32.3" x2="11.3" y2="36.7" />
                <line x1="16.5" y1="8.2" x2="19.2" y2="13.4" />
                <line x1="31.5" y1="8.2" x2="28.8" y2="13.4" />
                <line x1="16.5" y1="39.8" x2="19.2" y2="34.6" />
                <line x1="31.5" y1="39.8" x2="28.8" y2="34.6" />
              </g>
              <g fill="#E8785E">
                <circle cx="24" cy="6" r="2.1" />
                <circle cx="24" cy="42" r="2.1" />
                <circle cx="6" cy="24" r="2.1" />
                <circle cx="42" cy="24" r="2.1" />
                <circle cx="11.3" cy="11.3" r="2" />
                <circle cx="36.7" cy="36.7" r="2" />
                <circle cx="36.7" cy="11.3" r="2" />
                <circle cx="11.3" cy="36.7" r="2" />
                <circle cx="16.5" cy="8.2" r="1.7" />
                <circle cx="31.5" cy="8.2" r="1.7" />
                <circle cx="16.5" cy="39.8" r="1.7" />
                <circle cx="31.5" cy="39.8" r="1.7" />
              </g>
            </svg>
          </span>
        </Link>
        <nav className="rail-nav">
           {railItems.map((item) =>
             item.href ? (
               <Link
                 className={`rail-item ${item.active ? "active" : ""}`}
                 key={item.label}
                 aria-label={item.label}
                 href={item.href}
                 onClick={closeMobileNav}
               >
                 <Icon name={item.icon} size={19} />
                 <span>{item.label}</span>
               </Link>
             ) : (
               <button
                 className={`rail-item ${item.active ? "active" : ""}`}
                 key={item.label}
                 aria-label={item.label}
                 onClick={closeMobileNav}
               >
                 <Icon name={item.icon} size={19} />
                 <span>{item.label}</span>
               </button>
             ),
           )}
        </nav>
        <button className="rail-item rail-settings" aria-label="Settings" onClick={closeMobileNav}><Icon name="settings" size={19} /><span>Settings</span></button>
      </aside>

      <div className="atlas-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            type="button"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="primary-nav"
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            <Icon name="menu" />
          </button>
          <div className="wordmark"><h1>Pathogen Atlas</h1><p>Explore the microscopic world of pathogens</p></div>
          <nav className="top-nav" aria-label="Section navigation">
            <Link className="top-nav-item active" href="/"><Icon name="spark" size={16} />Explore</Link>
            <Link className="top-nav-item" href="/compare"><Icon name="compare" size={16} />Compare</Link>
            <Link className="top-nav-item" href="/timeline"><Icon name="timeline" size={16} />Timeline</Link>
            <Link className="top-nav-item" href="/library"><Icon name="library" size={16} />Library</Link>
            <Link className="top-nav-item" href="/quiz"><Icon name="check" size={16} />Quizzes</Link>
            <Link className="top-nav-item" href="/notes"><Icon name="note" size={16} />Notes</Link>
          </nav>
          <div className="top-actions"><button className="search-box" aria-label="Search viruses and symptoms"><Icon name="search" size={17} /><span>Search viruses, symptoms...</span><kbd>⌘ K</kbd></button><button className="profile-button" aria-label="Open profile"><span>MA</span></button><Icon name="chevron" size={14} /></div>
        </header>

        <section className="workspace">
          <section className="collection-panel panel-card" aria-labelledby="collection-heading">
            <div className="panel-heading"><h2 id="collection-heading">Collection</h2><span>8 Items</span></div>
            <div className="pathogen-list">
              {pathogens.map((pathogenOption) => {
                const isSelected = selectedPathogen === pathogenOption.name;

                return <button aria-pressed={isSelected} key={pathogenOption.name} className={`pathogen-row ${isSelected ? "selected" : ""}`} onClick={() => setSelectedPathogen(pathogenOption.name)}><Image src={`/assets/images/renders/${pathogenOption.image}`} alt="" width={54} height={54} /><span><strong>{pathogenOption.name}</strong><small>{pathogenOption.family}</small></span>{isSelected && <i aria-hidden="true" className="pathogen-selected-dot" />}</button>;
              })}
            </div>
            <button className="outline-button collection-button">View All Pathogens <Icon name="chevron" size={16} /></button>
          </section>

          <section className="specimen-panel panel-card" aria-labelledby="specimen-heading">
            <div className="specimen-copy"><span className="eyebrow">{pathogen.category}</span><h2 id="specimen-heading">{pathogen.name}</h2><h3>{pathogen.subtitle}</h3><p>{pathogen.description}</p><div className="tag-list">{pathogen.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            <SpecimenIllustration
              pathogen={pathogen}
              xRayMode={viewMode === "X-Ray"}
            />
            <div className="viewer-footer"><div className="viewer-hints"><span><Icon name="rotate" size={16} />Drag to rotate</span><span><Icon name="circle" size={16} />Scroll to zoom</span><span><Icon name="search" size={16} />Click on a part</span></div><div className="view-toggle" role="group" aria-label="Specimen view mode"><button type="button" className={viewMode === "3D" ? "active" : ""} aria-pressed={viewMode === "3D"} onClick={() => setViewMode("3D")}>3D</button><button type="button" className={viewMode === "X-Ray" ? "active" : ""} aria-pressed={viewMode === "X-Ray"} onClick={() => setViewMode("X-Ray")}>X-Ray</button></div></div>
          </section>

          <aside className="overview-panel panel-card" aria-labelledby="overview-heading">
            <div className="overview-title"><h2 id="overview-heading">Overview</h2><Image src={`/assets/images/renders/${pathogen.image}`} alt="" width={64} height={64} /></div>
            <dl className="facts-list"><div><dt><Icon name="flask" size={16} />Type</dt><dd className="accent-text">{pathogen.type}</dd></div><div><dt><Icon name="circle" size={16} />Family</dt><dd>{pathogen.family}</dd></div><div><dt><Icon name="cube" size={16} />Size</dt><dd>{pathogen.size}</dd></div><div><dt><Icon name="book" size={16} />Genome</dt><dd>{pathogen.genome}</dd></div><div><dt><Icon name="timeline" size={16} />Discovery</dt><dd>{pathogen.discovery}</dd></div><div><dt><Icon name="map" size={16} />Origin</dt><dd>{pathogen.origin}</dd></div></dl>
            <div className="overview-divider" /><h3 className="section-label">Key Facts</h3><div className="key-facts"><div className="fact-card fact-blue"><span className="fact-icon"><Icon name="flask" size={16} /></span><span><b>Transmission</b><small>{pathogen.keyFacts.transmission}</small></span></div><div className="fact-card fact-amber"><span className="fact-icon"><Icon name="spark" size={16} /></span><span><b>Symptoms</b><small>{pathogen.keyFacts.symptoms}</small></span></div><div className="fact-card fact-green"><span className="fact-icon"><Icon name="check" size={16} /></span><span><b>Prevention</b><small>{pathogen.keyFacts.prevention}</small></span></div><div className="fact-card fact-purple"><span className="fact-icon"><Icon name="cube" size={16} /></span><span><b>Treatment</b><small>{pathogen.keyFacts.treatment}</small></span></div></div><Link className="primary-button" href={`/pathogen/${pathogen.slug}`}>View Detailed Lesson <Icon name="chevron" size={17} /></Link>
          </aside>
        </section>

        <section className="learning-strip" aria-labelledby="learn-heading"><div className="sr-only" id="learn-heading">Learning modules</div>{learningCards.map((card) => <LearningCard card={card} key={`${card.category}-${pathogen.slug}`} onExpand={openLightbox} pathogenName={pathogen.name} pathogenSlug={pathogen.slug} />)}</section>
      </div>
      {lightboxAsset && <ImageLightbox asset={lightboxAsset} onClose={closeLightbox} />}
    </main>
  );
}
