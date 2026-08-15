import { useState } from "react";
import { questions } from "../data/questions";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";

function Quiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleAnswer = () => {
    // Last question → finish quiz
    if (currentQuestion >= questions.length - 1) {
      onComplete();
      return;
    }

    setCurrentQuestion((prev) => prev + 1);
  };

  const question = questions[currentQuestion];

  // Safety check
  if (!question) {
    onComplete();
    return null;
  }

  return (
    <section className="quiz-section">
      <div className="quiz-container">

        <ProgressBar
          current={currentQuestion + 1}
          total={questions.length}
        />

        <QuestionCard
          key={question.id}
          question={question}
          onAnswer={handleAnswer}
        />

      </div>
    </section>
  );
}

export default Quiz;