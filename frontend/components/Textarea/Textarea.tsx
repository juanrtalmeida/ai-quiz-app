"use client";

import React from "react";
import styles from "./Textarea.module.css";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  const classes = [styles.textarea, className].filter(Boolean).join(" ");

  if (label) {
    return (
      <div className={styles.wrapper}>
        <label className={styles.label}>{label}</label>
        <textarea className={classes} {...props} />
      </div>
    );
  }

  return <textarea className={classes} {...props} />;
}
