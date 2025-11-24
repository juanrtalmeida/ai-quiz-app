import LogoLoader from '@/assets/logo-loader.png'
import TodoList from '@/assets/todo-list.png'
import Image from 'next/image';
import styles from './Loading.module.css';

export function Loading() {
  return <div className={styles.loadingContainer}>
    <div className={styles.loadingImages}>
      <Image width={200} src={LogoLoader} alt="logo loader" className={styles.logoLoader} />
      <div className={styles.loadingStrokeContainer}>
        <div className={styles.loadingStroke} />
      </div>
      <Image width={200} src={TodoList} alt="todo list" className={styles.todoList} />
    </div>
    <strong className={styles.loadingText}>Generating Quiz Questions</strong>
    <p className={styles.loadingTextDescription}>Reading your materials...</p>
  </div>;
}