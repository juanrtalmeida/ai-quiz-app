"use client";

import { useState, useEffect } from "react";
import { useGenerateQA } from "@/hooks/useGenerateQA";
import { useQuizStore } from "@/store/quizStore";
import { useRouter } from "next/navigation";
import { useDropzone } from 'react-dropzone'
import styles from "./UploadStep.module.css";
import Image from 'next/image'
import PdfFiles from '@/assets/pdf-files.png'
import Logo from '@/public/logo.svg'
import { Loading } from "../Loading/Loading";
import { QuizesHistory } from "./QuizesHistory/QuizesHistory";
const MAX_MB = 10;

export function UploadStep() {
  const [error, setError] = useState<string | null>(null);
  const { mutateAsync, isPending } = useGenerateQA();
  const router = useRouter();
  const { setQuestions, loadHistory, setFilename } = useQuizStore();

  const onDropAccepted = async (acceptedFiles: File[]) => {
    setError(null);
    const uploadedFile = acceptedFiles[0];
    setFilename(uploadedFile.name);

    try {
      const generatedResponse = await mutateAsync(uploadedFile);
      setQuestions(generatedResponse.questions);
      router.push("/edit");
    } catch (e) {
      setError(
        (e as Error).message ||
        "An error occurred while processing the file. Please try again."
      );
      setFilename(undefined);
    }
  };

  const onDropRejected = () => {
    setError(
      "File type not supported. Please upload a PDF file."
    );
  }

  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    maxSize: MAX_MB * 1024 * 1024,
    multiple: false,
    onDropAccepted,
    onDropRejected
  });
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  if (isPending) {
    return <Loading />;
  }

  return (
    <div className={styles.uploadWrapper}>
      <div className={styles.logoContainer}>
        <Image src={Logo} alt="logo" />
        <h1 className={styles.title}>Unstuck Quiz Generator</h1>
      </div>
      <p className={styles.description}>Generate quiz quiz your course materials, or textbooks to help you study faster and smarter.</p>
      <div {...getRootProps()} className={`${styles.uploadContainer} ${isDragActive ? `${styles.dragActive}` : ''}`}>
        <input {...getInputProps()} />
        <div className={styles.uploadDashes}>
          <Image width={100} src={PdfFiles} alt="pdf files" />
          <p ><span className={styles.uploadClick}>Click to upload</span> <span className={styles.uploadText}> or drag and drop</span> </p>
          <p className={styles.uploadTextDescription}>Drop Course Materials and start generating - for <strong>FREE</strong></p>
        </div>
      </div>
      {error && <p className={styles.error}>{error}</p>}
      <QuizesHistory />
    </div>
  );
}
