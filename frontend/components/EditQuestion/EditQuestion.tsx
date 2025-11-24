import { Question, useQuizStore } from '@/store/quizStore';
import { Textarea } from '../Textarea/Textarea';
import styles from './EditQuestion.module.css'
import Button from '../Button/Button';
import { EditQuestionOption } from './EditQuestionOption/EditQuestionOption';

type OptionEditRowProps = {
  question: Question
  index: number
}
export function EditQuestion({ question, index }: OptionEditRowProps) {
  const { updateQuestion } = useQuizStore()
  return (

    <div key={question.id} className={styles.questionCard}>
      <p className={styles.questionIndex}>Question {index + 1}</p>
      <Textarea
        className={styles.questionInput}
        value={question.question}
        onChange={(e) =>
          updateQuestion(question.id, { question: e.target.value })
        }
      />
      <div className={styles.divider} />
      <div>
        <div className={styles.label}>Multiple Choices</div>
        <div className={styles.optionsContainer}>
          {(question.options || []).map((opt, oidx) => (
            <EditQuestionOption option={opt} index={oidx} question={question} key={oidx} />
          ))}

          <Button
            size="small"
            onClick={() => updateQuestion(question.id, { options: [...(question.options || []), ""] })}
          >
            Add option
          </Button>
        </div>
      </div>
    </div>
  )
}
