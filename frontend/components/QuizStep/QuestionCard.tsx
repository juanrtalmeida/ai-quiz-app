"use client";

import React from "react";
import { Question } from "@/store/quizStore";
import { OptionSelect } from "@/components/OptionSelect/OptionSelect";
import { Textarea } from "@/components/Textarea/Textarea";
import styles from "./QuizStep.module.css";

type Props = {
  question: Question;
  userAnswer: string;
  submitted: boolean;
  setUserAnswer: (v: string) => void;
  onAnswerChange: (v: string) => void;
};

export default function QuestionCard({ question, userAnswer, submitted, setUserAnswer, onAnswerChange }: Props) {
  return (
    <div className={styles.questionCard}>
      <p className={styles.questionText}>{question.question}</p>

      {question.options && question.options.length > 0 ? (
        <OptionSelect
          options={question.options}
          value={userAnswer}
          onChange={submitted ? onAnswerChange : setUserAnswer}
          disabled={false}
          showCorrectMark={submitted}
          correctAnswer={question.answer}
        />
      ) : (
        <Textarea
          value={userAnswer}
          onChange={(e) => {
            const newVal = e.target.value;
            setUserAnswer(newVal);
            if (submitted && newVal.trim()) {
              onAnswerChange(newVal);
            }
          }}
          disabled={false}
          placeholder="Type your answer..."
        />
      )}
    </div>
  );
}
