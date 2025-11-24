"use client";

import { useState, useEffect } from "react";
import { useQuizStore } from "@/store/quizStore";
import styles from "./QuizStep.module.css";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import QuestionCard from "./QuestionCard";
import NavigationRow from "./NavigationRow";

export function QuizStep() {
  const {
    questions,
    currentIndex,
    recordAnswer,
    goPreviousQuestion,
    goNextQuestion,
    answers,
  } = useQuizStore();
  const router = useRouter();

  useEffect(() => {
    if (!questions.length) router.push("/");
  }, [questions.length, router]);

  if (!questions.length) return null;

  const question = questions[currentIndex];
  const existing = answers.find((a) => a.questionId === question.id);
  const [userAnswer, setUserAnswer] = useState(existing?.userAnswer ?? "");
  const [submitted, setSubmitted] = useState<boolean>(!!existing);

  useEffect(() => {
    const newExisting = answers.find((a) => a.questionId === question.id);
    setUserAnswer(newExisting?.userAnswer ?? "");
    setSubmitted(!!newExisting);
  }, [currentIndex, question.id, answers]);

  const onSubmit = () => {
    if (!userAnswer.trim()) return;
    recordAnswer({ questionId: question.id, userAnswer });
    setSubmitted(true);
  };

  const onAnswerChange = (newAnswer: string) => {
    setUserAnswer(newAnswer);
    if (newAnswer.trim()) recordAnswer({ questionId: question.id, userAnswer: newAnswer });
  };

  const isCorrect = answers.find((a) => a.questionId === question.id)?.isCorrect;
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < questions.length - 1;

  return (
    <div>
      <h2 className={styles.stepTitle}>3. Take quiz</h2>
      <p className={styles.quizMeta}>
        Question {currentIndex + 1} of {questions.length}
      </p>

      <QuestionCard
        question={question}
        userAnswer={userAnswer}
        submitted={submitted}
        setUserAnswer={setUserAnswer}
        onAnswerChange={onAnswerChange}
      />

      {!submitted ? (
        <div className={styles.submitWrap}>
          <Button onClick={onSubmit} disabled={!userAnswer.trim()}>
            Submit answer
          </Button>
        </div>
      ) : (
        <div className={styles.feedbackWrap}>
          <p className={isCorrect ? styles.correctText : styles.incorrectText + " " + styles.feedbackMessage}>
            {isCorrect ? "Correct 🎉" : "Incorrect"}
          </p>
          {!isCorrect && <p className={styles.subtleText}>Correct answer: <span className={styles.correctAnswer}>{question.answer}</span></p>}
        </div>
      )}

      <NavigationRow
        hasPrevious={hasPrevious}
        hasNext={hasNext}
        onPrevious={goPreviousQuestion}
        onNextOrFinish={() => {
          if (hasNext) goNextQuestion();
          else router.push("/results");
        }}
        disabledNext={!hasNext && !submitted}
      />
    </div>
  );
}
