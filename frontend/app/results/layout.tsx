'use client'
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
import PdfFile from '@/assets/pdf-file.svg'
import Image from 'next/image'
import styles from './layout.module.css'
import { useQuizStore } from "@/store/quizStore";
export default function RootLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { filename } = useQuizStore();

  return (
    <div>
      <div>
        <button className={styles.backButton} onClick={() => router.push('/')}>
          {"<"}
          <Image src={PdfFile} alt="PDF Quiz Logo" width={24} height={24} />
          <span>{filename?.length ?? 0 > 20 ? `${filename?.slice(0, 20)}...` : filename}</span>
        </button>
      </div>
      {children}
    </div>
  );
}


