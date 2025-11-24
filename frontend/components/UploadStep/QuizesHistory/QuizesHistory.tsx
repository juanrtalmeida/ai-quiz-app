'use client'
import { useQuizStore } from "@/store/quizStore";
import { useRouter } from "next/navigation";
import styles from "./QuizesHistory.module.css";

export function QuizesHistory() {
  const router = useRouter();
  const { pastQuizzes, loadQuizFromHistory } = useQuizStore();
  return pastQuizzes && pastQuizzes.length > 0 && (
    <div className={styles.historySection}>
      <h3>Past quizzes</h3>
      <ul className={styles.historyList}>
        {pastQuizzes.map((h) => (
          <li key={h.id} className={styles.historyRow}>
            <div>
              <div className={styles.historyName}>{h.name}</div>
              <div className={styles.historyMeta}>{new Date(h.date).toLocaleString()} · {h.filename}</div>
            </div>
            <div>
              <button className={styles.loadButton} onClick={() => { loadQuizFromHistory(h.id); router.push('/edit'); }}>Load</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
