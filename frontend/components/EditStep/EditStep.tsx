"use client";

import React, { useState } from "react";
import { useQuizStore } from "@/store/quizStore";
import { useRouter } from "next/navigation";
import Button from "@/components/Button/Button";
import { Loading } from "../Loading/Loading";
import styles from "./EditStep.module.css";
import { EditQuestion } from "../EditQuestion/EditQuestion";
import { useEffect } from "react";
import Image from "next/image";
import Logo from '@/public/logo.svg'

export function EditStep() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { questions, setQuestions, filename, saveCurrentToHistory } = useQuizStore();
  useEffect(() => {
    try {
      if (!questions || questions.length === 0) {
        const raw = localStorage.getItem("current_draft");
        if (raw) {
          const parsed = JSON.parse(raw) as typeof questions;
          if (parsed && parsed.length) {
            setQuestions(parsed);
          }
        }
      }
    } catch (e) {

    }
  }, [questions.length, setQuestions]);

  return (
    isLoading ? <Loading /> : <div className={styles.editStepContainer}>
      <div className={styles.header}>
        <Image src={Logo} alt="PDF Quiz Logo" width={24} height={24} />
        <h1>
          Review and edit your questions
        </h1>
      </div>
      <div className={styles.scrollArea}>
        {questions.map((question, index) => <EditQuestion question={question} index={index} key={question.id} />)}
      </div>

      <div className={styles.footerActions}>
        <Button onClick={() => {
          setIsLoading(true);
          // show loading briefly then navigate to quiz
          setTimeout(() => router.push('/quiz'), 700);
        }}>
          Start quiz
        </Button>
        <Button variant="secondary" onClick={() => {
          const name = window.prompt('Save quiz as (name):', filename || 'My Quiz');
          if (name) saveCurrentToHistory(name);
        }}>
          Save snapshot
        </Button>
      </div>
    </div>

  );
}
