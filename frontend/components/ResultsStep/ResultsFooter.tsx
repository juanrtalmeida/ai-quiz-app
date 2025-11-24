"use client";

import React from "react";
import Button from "@/components/Button/Button";
import styles from "./ResultsStep.module.css";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/store/quizStore";

export default function ResultsFooter() {
  const router = useRouter();
  const resetQuiz = useQuizStore((s) => s.resetQuiz);

  return (
    <div className={styles.footerActions}>
      <Button variant="secondary" onClick={() => router.push('/quiz')}>
        Review quiz
      </Button>
      <Button onClick={() => { resetQuiz(); router.push('/'); }}>
        Start over
      </Button>
    </div>
  );
}
