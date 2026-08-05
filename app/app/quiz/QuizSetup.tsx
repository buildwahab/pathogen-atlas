"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pathogens } from "../../data/pathogens";

const difficulties = ["Easy", "Medium", "Hard"] as const;
const questionCounts = [5, 10, 20] as const;

export default function QuizSetup() {
  const [pathogen, setPathogen] = useState("all");
  const [difficulty, setDifficulty] = useState<(typeof difficulties)[number]>("Medium");
  const [questionCount, setQuestionCount] = useState<(typeof questionCounts)[number]>(10);

  return (
    <main className="quiz-page">
      <header className="quiz-header">
        <Link className="quiz-brand" href="/">
          <span className="quiz-brand-orb" aria-hidden="true" />
          <span>
            <strong>Pathogen Atlas</strong>
            <small>Interactive learning laboratory</small>
          </span>
        </Link>
        <Link className="quiz-back" href="/">Back to atlas</Link>
      </header>

      <section className="quiz-intro" aria-labelledby="quiz-title">
        <p className="quiz-eyebrow">Knowledge check</p>
        <h1 id="quiz-title">Build your quiz</h1>
        <p>Choose a focus, set the challenge, and test your understanding of the microscopic world.</p>
      </section>

      <form className="quiz-setup" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="quiz-section">
          <legend><span>01</span> Choose your focus</legend>
          <div className="quiz-pathogen-grid">
            <label className={`quiz-choice quiz-all-choice ${pathogen === "all" ? "is-selected" : ""}`}>
              <input type="radio" name="pathogen" value="all" checked={pathogen === "all"} onChange={() => setPathogen("all")} />
              <span className="quiz-choice-mark" aria-hidden="true">✦</span>
              <span><strong>All pathogens</strong><small>Explore the full collection</small></span>
            </label>
            {pathogens.map((item) => (
              <label className={`quiz-choice ${pathogen === item.slug ? "is-selected" : ""}`} key={item.slug}>
                <input type="radio" name="pathogen" value={item.slug} checked={pathogen === item.slug} onChange={() => setPathogen(item.slug)} />
                <Image src={`/assets/images/renders/${item.image}`} alt="" width={46} height={46} />
                <span><strong>{item.name}</strong><small>{item.subtitle}</small></span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="quiz-options">
          <fieldset className="quiz-section">
            <legend><span>02</span> Difficulty</legend>
            <div className="quiz-segmented">
              {difficulties.map((item) => (
                <label className={difficulty === item ? "is-selected" : ""} key={item}>
                  <input type="radio" name="difficulty" value={item} checked={difficulty === item} onChange={() => setDifficulty(item)} />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="quiz-section">
            <legend><span>03</span> Question count</legend>
            <div className="quiz-segmented">
              {questionCounts.map((item) => (
                <label className={questionCount === item ? "is-selected" : ""} key={item}>
                  <input type="radio" name="question-count" value={item} checked={questionCount === item} onChange={() => setQuestionCount(item)} />
                  {item} questions
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="quiz-actions">
          <p aria-live="polite"><strong>{pathogen === "all" ? "All pathogens" : pathogens.find((item) => item.slug === pathogen)?.name}</strong><span>{difficulty} · {questionCount} questions</span></p>
          <button className="quiz-start" type="submit">Start quiz <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </main>
  );
}