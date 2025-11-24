"use client";

import React from "react";
import Button from "@/components/Button/Button";
import styles from "./ResultsStep.module.css";

type Props = { correctCount: number; total: number; name?: string };

export default function ResultsHeader({ correctCount, total, name }: Props) {
  const percent = total ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className={styles.resultCard}>
      <div className={styles.celebration} aria-hidden />
      <div className={styles.checkWrap}>
        <svg className={styles.checkIcon} width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" fill="#10b981" />
          <path d="M16.2 8.3a.75.75 0 0 0-1.1-1.02L10 12.31 8.9 11.22a.75.75 0 1 0-1.06 1.06l1.7 1.7a.75.75 0 0 0 1.06 0l5.6-5.6z" fill="#fff" />
        </svg>
      </div>

      <div className={styles.congratsText}>
        Great work, you did very good on your quiz.
      </div>

      <div className={styles.bigScore}>
        {correctCount}/{total}
      </div>

      <div className={styles.progressContainer} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.progressGreen} style={{ width: `${percent}%` }} />
        <div className={styles.progressRed} style={{ width: `${100 - percent}%` }} />
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}><span className={styles.legendDotGreen} /> Answered Correctly</div>
        <div className={styles.legendItem}><span className={styles.legendDotRed} /> Missed answers</div>
      </div>

      <div className={styles.shareWrap}>
        <Button className={styles.shareButton}>Share results</Button>
      </div>
    </div>
  );
}
