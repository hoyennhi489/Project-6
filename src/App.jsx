import { useState } from 'react';

const quizQuestions = [
  {
    id: 1,
    question: 'Which city is famous for the Eiffel Tower?',
    options: ['London', 'Paris', 'Rome', 'Madrid'],
    correctAnswer: 'Paris',
  },
  {
    id: 2,
    question: 'In which direction does the sun rise?',
    options: ['West', 'South', 'North', 'East'],
    correctAnswer: 'East',
  },
  {
    id: 3,
    question: 'What should we drink to stay healthy?',
    options: ['Coffee', 'Water', 'Soda', 'Alcohol'],
    correctAnswer: 'Water',
  },
];

export default function App() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quizQuestions[questionIndex];

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setFeedback('');
  };

  const handleSubmit = () => {
    if (!selectedOption) {
      setFeedback('Please select an answer before continuing.');
      return;
    }

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextIndex = questionIndex + 1;
    if (nextIndex < quizQuestions.length) {
      setQuestionIndex(nextIndex);
      setSelectedOption('');
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption('');
    setScore(0);
    setFeedback('');
    setIsFinished(false);
  };

  return (
    <div className="app-shell">
      <header>
        <h1>General Knowledge Quiz</h1>
        <p>Answer each question and see your final score.</p>
      </header>

      <main className="quiz-board">
        {isFinished ? (
          <section className="summary-card">
            <h2>Congratulations, you finished!</h2>
            <p>You answered {score} out of {quizQuestions.length} questions correctly.</p>
            <button onClick={handleRestart}>Play Again</button>
          </section>
        ) : (
          <section className="question-card">
            <div className="question-top">
              <span>Question {questionIndex + 1}/{quizQuestions.length}</span>
              <h2>{currentQuestion.question}</h2>
            </div>

            <div className="options-grid">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`option-button ${selectedOption === option ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            {feedback && <div className="feedback-text">{feedback}</div>}
            <button className="primary-button" onClick={handleSubmit}>
              Submit Answer
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
