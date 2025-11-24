import { OptionEditRow } from "@/components/OptionEditRow/OptionEditRow";
import { Question, useQuizStore } from "@/store/quizStore";
type OptionEditRowProps = {
  option: string
  index: number
  question: Question
}
export function EditQuestionOption({ question, index, option }: OptionEditRowProps) {
  const { updateQuestion } = useQuizStore()
  return <OptionEditRow
    key={index}
    option={option}
    isCorrect={question.answer === option}
    onOptionChange={(newValue) => {
      const newOptions = [...(question.options || [])];
      newOptions[index] = newValue;
      const newAnswer = question.answer === option ? newValue : question.answer;
      updateQuestion(question.id, { options: newOptions, answer: newAnswer });
    }}
    onMarkCorrect={() => updateQuestion(question.id, { answer: option })}
    onRemove={() => {
      const newOptions = (question.options || []).filter((_, i) => i !== index);
      let newAnswer = question.answer;
      if (question.answer === option) {
        newAnswer = newOptions[0] ?? "";
      }
      updateQuestion(question.id, { options: newOptions, answer: newAnswer });
    }}
  />
}