import { useState } from "react";

function QuestionCard({ question, onAnswer }) {
  const [noPosition, setNoPosition] = useState(null);
  const [message, setMessage] = useState("");
  const [answering, setAnswering] = useState(false);

  const handleYes = () => {
    // Prevent multiple clicks
    if (answering) return;

    setAnswering(true);
    setMessage(question.yesMessage);

    setTimeout(() => {
      onAnswer("yes");
    }, 1200);
  };

  const handleNo = () => {
    // Don't allow NO while YES transition is happening
    if (answering) return;

    setMessage(question.noMessage);

    setNoPosition({
      left: `${Math.random() * 55 + 20}%`,
      top: `${Math.random() * 45 + 30}%`,
    });
  };

  return (
    <div className="question-card">

      <div className="question-number">
        QUESTION
      </div>

      <h2>{question.question}</h2>

      <div className="answer-area">

        <button
          className="yes-button"
          onClick={handleYes}
          disabled={answering}
        >
          YES 😌
        </button>

        <button
          className="no-button"
          onMouseEnter={handleNo}
          onClick={handleNo}
          disabled={answering}
          style={
            noPosition
              ? {
                  position: "fixed",
                  left: noPosition.left,
                  top: noPosition.top,
                }
              : {}
          }
        >
          NO 😏
        </button>

      </div>

      {message && (
        <div className="answer-message">
          {message}
        </div>
      )}

    </div>
  );
}

export default QuestionCard;