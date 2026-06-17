import { useLocation, useNavigate } from "react-router-dom";
const Reviews = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { userAnswers, useAnswer, userAnswer, questionBank } = state || {};

  if (!questionBank) return;
  <p>Loading...</p>;
  return (
    <div
      className="review-container p-4 text-white"
      style={{ background: "rgba(0,0,0,0.8)", minHeight: "10vh" }}
    >
      <h2 className="pb-5">Question Review</h2>
      {questionBank.map((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.answer;
        return (
          <div
            key={q.number}
            className="mb-4 p-3 rounded"
            style={{
              background: isCorrect
                ? "rgba(1, 109, 59, 0.8)"
                : "rgba(250, 46, 46, 0.8)",
            }}
          >
            <h5>
              <strong>Q{q.number}</strong>.{q.question}
            </h5>
            {!isCorrect && (
              <>
                <p>
                  Your answer :<span> {userAnswer || ""} </span>
                </p>
                <p>
                  Correct answer :<span> {q.answer} </span>
                </p>
              </>
            )}
            {isCorrect && (
              <p>
                Correct!<span> {userAnswer} </span>
              </p>
            )}
          </div>
        );
      })}
      <button onClick={() => navigate(-1)} className="border-0 rounded-3 mb-4">
        Restart Quiz
      </button>
    </div>
  );
};

export default Reviews;
