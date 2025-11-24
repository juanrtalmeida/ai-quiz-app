"use client";

import React from "react";
import styles from "./Input.module.css";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...props }: InputProps) {
  const classes = [styles.input, className].filter(Boolean).join(" ");

  if (label) {
    return (
      <div className={styles.wrapper}>
        <label className={styles.label}>{label}</label>
        <input className={classes} {...props} />
      </div>
    );
  }

  return <input className={classes} {...props} />;
}
