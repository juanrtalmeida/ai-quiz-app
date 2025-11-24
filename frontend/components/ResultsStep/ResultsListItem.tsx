"use client";

import React from "react";
import { QuizAnswer, Question } from "@/store/quizStore";
import styles from "./ResultsStep.module.css";

type Props = { q: Question; idx: number; ans?: QuizAnswer };

export default function ResultsListItem({ q, idx, ans }: Props) {
  const isCorrect = ans?.isCorrect ?? false;
  return (
    <div key={q.id} className={styles.questionCard}>
      <p className={styles.questionIndex}>Question {idx + 1}</p>
      <p className={styles.questionText}>{q.question}</p>
      <p className={styles.yourAnswerText}>
        Your answer: <span className={isCorrect ? styles.correctText : styles.incorrectText}>{ans?.userAnswer || "<no answer>"}</span>
      </p>
      {!isCorrect && (
        <p className={styles.subtleText}>
          Correct answer: <span className={styles.correctAnswer}>{q.answer}</span>
        </p>
      )}
    </div>
  );
}
