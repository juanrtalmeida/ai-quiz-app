"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/apiClient";
import type { Question } from "@/store/quizStore";

type GenerateQAResponse = {
  questions: Question[];
};

export const useGenerateQA = () => {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post<GenerateQAResponse>("/generate-qa", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data;
    },
  });
};
