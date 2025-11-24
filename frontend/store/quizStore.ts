"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Question = {
  id: string;
  question: string;
  answer: string;
  options?: string[];
};

export type QuizAnswer = {
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
};

type PastQuiz = {
  id: string;
  name: string;
  filename?: string;
  date: number;
  questions: Question[];
};

type QuizState = {
  questions: Question[];
  currentIndex: number;
  answers: QuizAnswer[];
  filename?: string;

  pastQuizzes: PastQuiz[];

  setQuestions: (questions: Question[]) => void;
  setFilename: (name?: string) => void;
  updateQuestion: (id: string, fields: Partial<Question>) => void;
  resetQuiz: () => void;
  recordAnswer: (payload: { questionId: string; userAnswer: string }) => void;
  goNextQuestion: () => void;
  goPreviousQuestion: () => void;
  goToQuestion: (index: number) => void;

  // history / persistence
  loadHistory: () => void;
  saveCurrentToHistory: (name: string) => void;
  loadQuizFromHistory: (id: string) => void;
};

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      questions: [],
      currentIndex: 0,
      answers: [],
      filename: undefined,
      pastQuizzes: [],

      setFilename: (name) => set({ filename: name }),

      setQuestions: (questions) =>
        set({
          questions,
          currentIndex: 0,
          answers: [],
        }),

      updateQuestion: (id, fields) =>
        set((state) => {
          const qs = state.questions.map((q) => (q.id === id ? { ...q, ...fields } : q));
          return { questions: qs };
        }),

      resetQuiz: () =>
        set({
          questions: [],
          currentIndex: 0,
          answers: [],
          filename: undefined,
        }),

      recordAnswer: ({ questionId, userAnswer }) => {
        const { questions } = get();
        const q = questions.find((qq) => qq.id === questionId);
        if (!q) return;

        const isCorrect =
          userAnswer.trim().toLowerCase() === q.answer.trim().toLowerCase();

        set((state) => {
          const filtered = state.answers.filter((a) => a.questionId !== questionId);
          return {
            answers: [
              ...filtered,
              { questionId, userAnswer, isCorrect },
            ],
          };
        });
      },

      goNextQuestion: () => {
        const { currentIndex, questions } = get();
        if (currentIndex + 1 < questions.length) {
          set({ currentIndex: currentIndex + 1 });
        }
      },

      goPreviousQuestion: () => {
        const { currentIndex } = get();
        if (currentIndex > 0) {
          set({ currentIndex: currentIndex - 1 });
        }
      },

      goToQuestion: (index: number) => {
        const { questions } = get();
        if (index >= 0 && index < questions.length) {
          set({ currentIndex: index });
        }
      },

      loadHistory: () => {
        try {
          // If there is legacy data under "quiz_history", migrate it into the persisted store
          const raw = localStorage.getItem("quiz_history");
          if (!raw) return;
          const parsed = JSON.parse(raw) as PastQuiz[];
          if (parsed && parsed.length) {
            set({ pastQuizzes: parsed });
          }
        } catch (e) {
          // ignore
        }
      },

      saveCurrentToHistory: (name: string) => {
        const { questions, filename, pastQuizzes } = get();
        if (!questions || questions.length === 0) return;
        const entry: PastQuiz = {
          id: Date.now().toString(),
          name,
          filename,
          date: Date.now(),
          questions,
        };
        const newHist = [entry, ...(pastQuizzes || [])];
        set({ pastQuizzes: newHist });
      },

      loadQuizFromHistory: (id: string) => {
        const { pastQuizzes } = get();
        const found = (pastQuizzes || []).find((p) => p.id === id);
        if (!found) return;
        set({ questions: found.questions, currentIndex: 0, answers: [], filename: found.filename });
      },
    }),
    {
      name: "quiz-storage",
      partialize: (state) => ({
        pastQuizzes: state.pastQuizzes,
        questions: state.questions,
        currentIndex: state.currentIndex,
        answers: state.answers,
        filename: state.filename,
      }),
    }
  )
);

