"use client";

import React from "react";
import Button from "@/components/Button/Button";
import styles from "./QuizStep.module.css";

type Props = {
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNextOrFinish: () => void;
  disabledNext: boolean;
};

export default function NavigationRow({ hasPrevious, hasNext, onPrevious, onNextOrFinish, disabledNext }: Props) {
  return (
    <div className={styles.navigationRow}>
      <Button variant="secondary" onClick={onPrevious} disabled={!hasPrevious}>
        ← Previous
      </Button>
      <Button onClick={onNextOrFinish} disabled={disabledNext}>
        {hasNext ? "Next →" : "Finish"}
      </Button>
    </div>
  );
}
