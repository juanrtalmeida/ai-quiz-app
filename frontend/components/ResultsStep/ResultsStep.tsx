"use client";

import { useQuizStore } from "@/store/quizStore";
import styles from "./ResultsStep.module.css";
import ResultsHeader from "./ResultsHeader";
import ResultsListItem from "./ResultsListItem";
import ResultsFooter from "./ResultsFooter";

export function ResultsStep() {
  const { questions, answers, filename } = useQuizStore();



  const correctCount = answers.filter((a) => a.isCorrect).length;

  return (
    <div className={styles.resultsStep}>

      <ResultsHeader correctCount={correctCount} total={questions.length} name={filename} />

      <div className={styles.scrollArea}>
        {questions.map((q, idx) => (
          <ResultsListItem key={q.id} q={q} idx={idx} ans={answers.find((a) => a.questionId === q.id)} />
        ))}
      </div>

      <ResultsFooter />
    </div>
  );
}
