import "../styles/globals.css";
import styles from "../styles/layout.module.css";
import type { ReactNode } from "react";
import { ReactQueryProvider } from "@/lib/react-query";
import { Metadata } from "next";
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
})
export const metadata: Metadata = {
  title: "Unstuck Quiz GeneratorPDF Quiz Generator",
  description: "Upload a PDF, generate questions with AI, and take a quiz.Generate quiz quiz your course materials, or textbooks to help you study faster and smarter.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className={styles.root}>
        <ReactQueryProvider>
          <main className={styles.main}>
            <section className={styles.section}>{children}</section>
          </main>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
