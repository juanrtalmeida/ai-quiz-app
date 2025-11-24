"use client";

import React from "react";
import styles from "./OptionEditRow.module.css";

export interface OptionEditRowProps {
  option: string;
  isCorrect: boolean;
  onOptionChange: (newValue: string) => void;
  onMarkCorrect: () => void;
  onRemove: () => void;
}

export function OptionEditRow({
  option,
  isCorrect,
  onOptionChange,
  onMarkCorrect,
  onRemove,
}: OptionEditRowProps) {
  return (
    <div className={styles.optionRowEdit}>
      <button
        type="button"
        onClick={onMarkCorrect}
        className={
          isCorrect
            ? `${styles.correctToggleButton} ${styles.correctToggleButtonSelected}`
            : styles.correctToggleButton
        }
        title={isCorrect ? "Correct answer" : "Mark as correct"}
      >
        ✓
      </button>

      <input
        type="text"
        value={option}
        onChange={(e) => onOptionChange(e.target.value)}
        className={styles.optionEditInput}
      />

      <button
        type="button"
        onClick={onRemove}
        className={styles.removeButton}
      >
        Remove
      </button>
    </div>
  );
}
