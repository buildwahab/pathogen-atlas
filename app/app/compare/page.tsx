"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import ModelViewer from "@/components/3d/ModelViewer";
import { pathogens } from "@/data/pathogens";

const initialLeft = "SARS-CoV-2";
const initialRight = "Influenza A";
type Pathogen = (typeof pathogens)[number];

const comparisonRows: Array<{
  label: string;
  getValue: (pathogen: Pathogen) => string;
}> = [
  { label: "Family", getValue: (pathogen) => pathogen.family },
  { label: "Virus Type", getValue: (pathogen) => pathogen.type },
  { label: "Genome", getValue: (pathogen) => pathogen.genome },
  {
    label: "Envelope",
    getValue: (pathogen) =>
      pathogen.tags.find((tag) => tag === "Enveloped" || tag === "Non-enveloped") ?? "Not specified in dataset",
  },
  { label: "Size", getValue: (pathogen) => pathogen.size },
  { label: "Host", getValue: () => "Not specified in dataset" },
  { label: "Discovery", getValue: (pathogen) => pathogen.discovery },
  { label: "Origin", getValue: (pathogen) => pathogen.origin },
  { label: "Transmission", getValue: (pathogen) => pathogen.keyFacts.transmission },
  { label: "Disease", getValue: (pathogen) => pathogen.subtitle },
  { label: "Symptoms", getValue: (pathogen) => pathogen.keyFacts.symptoms },
  { label: "Prevention", getValue: (pathogen) => pathogen.keyFacts.prevention },
  { label: "Treatment", getValue: (pathogen) => pathogen.keyFacts.treatment },
];

export default function ComparePage() {
  const [leftSelection, setLeftSelection] = useState(initialLeft);
  const [rightSelection, setRightSelection] = useState(initialRight);
  const leftPathogen = pathogens.find(({ name }) => name === leftSelection) ?? pathogens[0];
  const rightPathogen = pathogens.find(({ name }) => name === rightSelection) ?? pathogens[1];

  const handleLeftChange = (name: string) => {
    if (name !== rightSelection) setLeftSelection(name);
  };

  const handleRightChange = (name: string) => {
    if (name !== leftSelection) setRightSelection(name);
  };

  return (
    <main className="compare-shell">
      <header className="compare-header">
        <Link className="compare-brand" href="/" aria-label="Return to Pathogen Atlas home">
          <span className="compare-brand-orb" />
          <span><strong>Pathogen Atlas</strong><small>Compare pathogens</small></span>
        </Link>
        <Link className="compare-back" href="/">Back to Explore</Link>
      </header>

      <section className="compare-intro" aria-labelledby="compare-heading">
        <span className="compare-eyebrow">Compare mode</span>
        <h1 id="compare-heading">Choose two pathogens to compare</h1>
        <p>Select two different entries from the Pathogen Atlas collection to set up your comparison.</p>
      </section>

      <section className="compare-grid" aria-label="Pathogen selectors">
        <PathogenSelector
          label="Pathogen one"
          pathogen={leftPathogen}
          selectedName={leftSelection}
          excludedName={rightSelection}
          onChange={handleLeftChange}
        />
        <PathogenSelector
          label="Pathogen two"
          pathogen={rightPathogen}
          selectedName={rightSelection}
          excludedName={leftSelection}
          onChange={handleRightChange}
        />
      </section>

      <section className="compare-viewers" aria-label="3D pathogen viewers">
        <article className="compare-viewer panel-card" key={leftPathogen.slug}>
          <div className="compare-viewer-heading">
            <span>Pathogen one</span>
            <h2>{leftPathogen.name}</h2>
          </div>
          <div className="compare-viewer-frame">
            <ModelViewer
              model={leftPathogen.model}
              className="compare-model-viewer"
              framing="centered"
              ariaLabel={`Interactive 3D model of ${leftPathogen.name}`}
            />
          </div>
          <dl className="compare-viewer-meta">
            <div><dt>Family</dt><dd>{leftPathogen.family}</dd></div>
            <div><dt>Genome</dt><dd>{leftPathogen.genome}</dd></div>
          </dl>
        </article>
        <article className="compare-viewer panel-card" key={rightPathogen.slug}>
          <div className="compare-viewer-heading">
            <span>Pathogen two</span>
            <h2>{rightPathogen.name}</h2>
          </div>
          <div className="compare-viewer-frame">
            <ModelViewer
              model={rightPathogen.model}
              className="compare-model-viewer"
              framing="centered"
              ariaLabel={`Interactive 3D model of ${rightPathogen.name}`}
            />
          </div>
          <dl className="compare-viewer-meta">
            <div><dt>Family</dt><dd>{rightPathogen.family}</dd></div>
            <div><dt>Genome</dt><dd>{rightPathogen.genome}</dd></div>
          </dl>
        </article>
      </section>

      <ComparisonTable leftPathogen={leftPathogen} rightPathogen={rightPathogen} />

      <style jsx global>{`
        .comparison-section {
          max-width: 1120px;
          margin: 22px auto 0;
          padding: clamp(20px, 3vw, 34px);
        }
        .compare-viewers {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(18px, 2.5vw, 28px);
          max-width: 1120px;
          width: 100%;
          margin: clamp(18px, 3vw, 30px) auto 0;
          padding: 0;
          box-sizing: border-box;
        }
        .compare-viewer {
          min-width: 0;
          overflow: hidden;
          padding: clamp(18px, 2.5vw, 26px);
          animation: compare-viewer-enter 320ms ease-out both;
        }
        .compare-viewer-heading {
          margin-bottom: 16px;
        }
        .compare-viewer-heading span {
          color: #ec765b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .compare-viewer-heading h2 {
          margin: 6px 0 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(21px, 2.3vw, 26px);
          font-weight: 500;
          letter-spacing: -0.03em;
        }
        .compare-viewer-frame {
          position: relative;
          aspect-ratio: 1;
          width: 100%;
          min-height: 0;
          overflow: hidden;
          border: 1px solid rgba(238, 229, 220, 0.9);
          border-radius: 16px;
          background:
            radial-gradient(circle at 50% 58%, rgba(255, 236, 220, 0.55) 0, transparent 42%),
            linear-gradient(145deg, rgba(250, 246, 241, 0.92), rgba(255, 253, 250, 0.98));
        }
        .compare-viewer-frame::after {
          content: "";
          position: absolute;
          z-index: 0;
          right: 18%;
          bottom: 10%;
          left: 18%;
          height: 14%;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255, 195, 151, 0.28) 0, transparent 70%);
          pointer-events: none;
        }
        .compare-model-viewer {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          min-height: 100%;
          aspect-ratio: 1;
        }
        .compare-viewer-meta {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin: 16px 0 0;
        }
        .compare-viewer-meta div {
          min-width: 0;
          padding: 11px 12px;
          border-radius: 10px;
          background: #faf6f1;
        }
        .compare-viewer-meta dt {
          margin-bottom: 4px;
          color: #8b837b;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .compare-viewer-meta dd {
          margin: 0;
          overflow-wrap: anywhere;
          color: #4d4843;
          font-size: 12px;
          font-weight: 600;
          line-height: 1.4;
        }
        .compare-selector {
          transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease;
        }
        .compare-selector:hover {
          border-color: rgba(236, 118, 91, 0.28);
          box-shadow: 0 12px 30px rgba(69, 54, 43, 0.07);
          transform: translateY(-1px);
        }
        .compare-select {
          cursor: pointer;
          transition: border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
        }
        .compare-select:hover {
          border-color: rgba(236, 118, 91, 0.55);
          background-color: #fffdfa;
        }
        .compare-select:focus-visible {
          border-color: #ec765b;
          outline: none;
          box-shadow: 0 0 0 3px rgba(236, 118, 91, 0.16);
        }
        @keyframes compare-viewer-enter {
          from { opacity: 0.35; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .comparison-heading {
          margin-bottom: 24px;
        }
        .comparison-heading span {
          color: #ec765b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .comparison-heading h2 {
          margin: 7px 0 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 32px);
          font-weight: 500;
          letter-spacing: -0.04em;
        }
        .comparison-scroll {
          overflow-x: auto;
          border: 1px solid #eee5dc;
          border-radius: 14px;
        }
        .comparison-table {
          width: 100%;
          min-width: 680px;
          border-collapse: collapse;
          table-layout: fixed;
        }
        .comparison-table th,
        .comparison-table td {
          padding: 17px 20px;
          border-bottom: 1px solid #eee8e1;
          vertical-align: top;
          text-align: left;
        }
        .comparison-table thead th {
          background: #faf6f1;
          color: #706b66;
          font-size: 11px;
          font-weight: 600;
        }
        .comparison-table thead th:not(:first-child) {
          color: #282725;
          font-size: 13px;
        }
        .comparison-table th:first-child {
          width: 22%;
        }
        .comparison-table tbody th {
          background: #fffdfa;
          color: #6f6861;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .comparison-table td {
          background: rgba(255, 253, 250, 0.72);
          color: #4d4843;
          font-size: 12px;
          line-height: 1.55;
        }
        .comparison-table td.is-different {
          background: #fff5ef;
          color: #8e432f;
          box-shadow: inset 3px 0 0 rgba(236, 118, 91, 0.42);
        }
        .comparison-table tr:last-child th,
        .comparison-table tr:last-child td {
          border-bottom: 0;
        }
        @media (max-width: 900px) {
          .compare-viewers {
            gap: 16px;
            padding: 0;
            width: 100%;
            max-width: 100%;
          }
          .compare-viewer {
            padding: 18px;
            min-width: 0;
            max-width: 100%;
          }
          .compare-viewer-frame {
            max-width: 100%;
          }
          .compare-viewer-meta {
            grid-template-columns: 1fr;
            gap: 8px;
          }
        }
        @media (max-width: 768px) {
          .compare-viewers {
            grid-template-columns: 1fr;
            gap: 10px;
            margin-top: 12px;
            padding: 0;
            width: 100%;
            max-width: 100%;
          }
          .compare-viewer {
            width: 100%;
            max-width: 100%;
            min-width: 0;
            padding: 14px 16px;
            box-sizing: border-box;
            border-radius: 14px;
          }
          .compare-viewer-heading {
            margin-bottom: 10px;
          }
          .compare-viewer-frame {
            max-width: 100%;
            border-radius: 12px;
          }
          .compare-model-viewer {
            width: 100%;
            max-width: 100%;
          }
          .compare-viewer-meta {
            grid-template-columns: 1fr;
            margin-top: 12px;
            gap: 8px;
          }
          .comparison-section {
            width: 100%;
            max-width: 100%;
            margin-top: 12px;
            padding: 14px 16px;
            box-sizing: border-box;
            border-radius: 14px;
          }
          .comparison-heading {
            margin-bottom: 12px;
          }
          .comparison-heading h2 {
            font-size: clamp(22px, 6vw, 28px);
          }
          .comparison-scroll {
            -webkit-overflow-scrolling: touch;
            border-radius: 12px;
          }
          .comparison-table {
            min-width: 480px;
          }
          .comparison-table th,
          .comparison-table td {
            padding: 12px;
            font-size: 11px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .compare-viewer,
          .compare-selector,
          .compare-select {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}

function ComparisonTable({ leftPathogen, rightPathogen }: { leftPathogen: Pathogen; rightPathogen: Pathogen }) {
  return (
    <section className="comparison-section panel-card" aria-labelledby="comparison-table-heading">
      <div className="comparison-heading">
        <span>Side-by-side details</span>
        <h2 id="comparison-table-heading">Pathogen comparison</h2>
      </div>
      <div className="comparison-scroll">
        <table className="comparison-table">
          <thead>
            <tr>
              <th scope="col">Characteristic</th>
              <th scope="col">{leftPathogen.name}</th>
              <th scope="col">{rightPathogen.name}</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => {
              const leftValue = row.getValue(leftPathogen);
              const rightValue = row.getValue(rightPathogen);
              const isDifferent = leftValue.trim().toLocaleLowerCase() !== rightValue.trim().toLocaleLowerCase();

              return (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className={isDifferent ? "is-different" : undefined}>{leftValue}</td>
                  <td className={isDifferent ? "is-different" : undefined}>{rightValue}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PathogenSelector({
  label,
  pathogen,
  selectedName,
  excludedName,
  onChange,
}: {
  label: string;
  pathogen: Pathogen;
  selectedName: string;
  excludedName: string;
  onChange: (name: string) => void;
}) {
  return (
    <article className="compare-selector panel-card">
      <div className="compare-selector-heading">
        <span>{label}</span>
        <span className="compare-selector-number">{pathogen.category}</span>
      </div>
      <div className="compare-pathogen-preview">
        <div className="compare-image-wrap">
          <Image src={`/assets/images/renders/${pathogen.image}`} alt="" width={150} height={150} priority />
        </div>
        <div>
          <span className="compare-family">{pathogen.family}</span>
          <h2>{pathogen.name}</h2>
          <p>{pathogen.subtitle}</p>
        </div>
      </div>
      <label className="compare-label" htmlFor={`${label}-select`}>Select pathogen</label>
      <select
        className="compare-select"
        id={`${label}-select`}
        value={selectedName}
        onChange={(event) => onChange(event.target.value)}
      >
        {pathogens.map((option) => (
          <option disabled={option.name === excludedName} key={option.slug} value={option.name}>
            {option.name}{option.name === excludedName ? " (selected on the other side)" : ""}
          </option>
        ))}
      </select>
    </article>
  );
}