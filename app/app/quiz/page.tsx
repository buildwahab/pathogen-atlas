import type { Metadata } from "next";
import QuizSetup from "./QuizSetup";
import "./quiz.css";

export const metadata: Metadata = {
  title: "Quiz | Pathogen Atlas",
  description: "Set up a pathogen knowledge quiz.",
};

export default function QuizPage() {
  return <QuizSetup />;
}