"use client";

import React from "react";
import styles from "./OptionSelect.module.css";

export interface OptionSelectProps {
  label?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  showCorrectMark?: boolean;
  correctAnswer?: string;
}

export function OptionSelect({
  label,
  options,
  value,
  onChange,
  disabled = false,
  showCorrectMark = false,
  correctAnswer,
}: OptionSelectProps) {
  return (
    <div>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.optionsContainer}>
        {options.map((opt, i) => {
          const selected = value === opt;
          const isCorrect = showCorrectMark && correctAnswer === opt;

          return (
            <button
              key={i}
              type="button"
              onClick={() => onChange(opt)}
              disabled={disabled}
              className={
                selected
                  ? `${styles.optionButton} ${styles.optionSelected}`
                  : styles.optionButton
              }
            >
              <span className={styles.optionText}>{opt}</span>
              {isCorrect && (
                <span className={styles.optionCheckIcon}>
                  <span className={styles.correctMark}>✓</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
