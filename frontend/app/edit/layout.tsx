'use client';
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
import styles from './layout.module.css'
export default function RootLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <div>
      <div>
        <button className={styles.backButton} onClick={() => router.push('/')}>
          <span> {"<"}</span>
          <span>Back</span>
        </button>
      </div>
      {children}
    </div>
  );
}
