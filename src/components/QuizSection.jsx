import { useEffect, useMemo, useState } from 'react';
import styles from '../styles/ExperiencePage.module.css';

function shuffleArray(source) {
  const array = [...source];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function QuizSection({ questions = [], questionCount = 50 }) {
  const [seed, setSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState([]);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const sanitizedCount = Math.min(questionCount, questions.length);

  const randomizedQuestions = useMemo(() => {
    if (!questions.length) {
      return [];
    }

    const shuffled = shuffleArray(questions);
    if (sanitizedCount) {
      return shuffled.slice(0, sanitizedCount);
    }
    return shuffled;
  }, [questions, sanitizedCount, seed]);

  useEffect(() => {
    setCurrentIndex(0);
    setAttempts([]);
    setScore(0);
    setCompleted(false);
  }, [randomizedQuestions]);

  const currentQuestion = randomizedQuestions[currentIndex];
  const currentAttempt = attempts[currentIndex];
  const totalAnswered = attempts.filter(Boolean).length;
  const totalQuestions = randomizedQuestions.length;

  if (!totalQuestions) {
    return null;
  }

  const handleSelect = (choiceIndex) => {
    if (completed || !currentQuestion) {
      return;
    }
    if (currentAttempt) {
      return;
    }

    const isCorrect = choiceIndex === currentQuestion.answerIndex;
    const nextAttempts = [...attempts];
    nextAttempts[currentIndex] = { selectedIndex: choiceIndex, isCorrect };
    setAttempts(nextAttempts);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!currentAttempt) {
      return;
    }
    if (currentIndex === totalQuestions - 1) {
      setCompleted(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      return;
    }
    setCurrentIndex((prev) => prev - 1);
  };

  const handleRestart = () => {
    setSeed((prev) => prev + 1);
  };

  if (completed) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <section className={styles.quizSection} aria-labelledby="quiz-summary">
        <div className={styles.quizSummaryCard}>
          <h2 id="quiz-summary">Rezultati i quiz-it orbital</h2>
          <p>
            Ke përgjigjur saktë {score} nga {totalQuestions} pyetje ({percentage}%).
          </p>
          <p>
            Rinis quizin për të marrë një kombinim të ri pyetjesh dhe për të testuar njohuritë e tua edhe më thellë.
          </p>
          <button type="button" className={styles.restartButton} onClick={handleRestart}>
            Rinis quizin
          </button>
        </div>
      </section>
    );
  }

  const progressLabel = `Pyetja ${currentIndex + 1} nga ${totalQuestions}`;

  return (
    <section className={styles.quizSection} aria-label="Quiz mbi dinamikën orbitale">
      <header className={styles.quizHeader}>
        <h2>Quiz interaktiv i dinamikës orbitale</h2>
        <p>
          Përgjigju në 50 pyetje me zgjedhje të shumëfishtë. Çdo herë do të marrësh një renditje të re rastësore dhe
          shpjegime të shkurtra për secilën përgjigje.
        </p>
        <div className={styles.quizProgressRow}>
          <span>{progressLabel}</span>
          <span>
            {totalAnswered}/{totalQuestions} të shënuara
          </span>
        </div>
      </header>

      <article className={styles.quizCard}>
        <header>
          <h3>{currentQuestion.prompt}</h3>
        </header>
        <div className={styles.quizChoices}>
          {currentQuestion.choices.map((choice, index) => {
            const isSelected = currentAttempt?.selectedIndex === index;
            const isCorrectChoice = currentQuestion.answerIndex === index;
            const showState = Boolean(currentAttempt);
            const buttonStateClass = showState
              ? isCorrectChoice
                ? styles.choiceCorrect
                : isSelected
                ? styles.choiceIncorrect
                : ''
              : '';

            return (
              <button
                key={choice}
                type="button"
                className={`${styles.choiceButton} ${buttonStateClass}`.trim()}
                onClick={() => handleSelect(index)}
                disabled={showState}
                aria-pressed={isSelected}
              >
                <span className={styles.choiceIndex}>{String.fromCharCode(65 + index)}.</span>
                <span>{choice}</span>
              </button>
            );
          })}
        </div>
        {currentAttempt && (
          <div
            className={currentAttempt.isCorrect ? styles.feedbackPositive : styles.feedbackNegative}
            role="status"
          >
            {currentAttempt.isCorrect ? 'Saktë! Forca jote orbitale është në rritje.' : 'Jo e saktë këtë herë, lexo shpjegimin.'}
          </div>
        )}
        {currentAttempt && (
          <p className={styles.explanationBox}>{currentQuestion.explanation}</p>
        )}
      </article>

      <footer className={styles.quizControls}>
        <button
          type="button"
          onClick={handlePrev}
          className={styles.navButton}
          disabled={currentIndex === 0}
        >
          Pyetja e mëparshme
        </button>
        <button
          type="button"
          onClick={handleNext}
          className={styles.navButtonPrimary}
          disabled={!currentAttempt}
        >
          {currentIndex === totalQuestions - 1 ? 'Përfundo quizin' : 'Pyetja tjetër'}
        </button>
      </footer>
    </section>
  );
}
