import { useNavigate } from "react-router-dom";
import WrongAnswers from "./Review";
const Score = ({ questionBank, userAnswers, restartQuiz }) => {
  const navigate = useNavigate();
  const handleRedirect = () => {
    navigate("/wronganswers",{ state: {userAnswers, questionBank}})}
  ;
  function getScore() {
    let finalScore = 0;

    userAnswers.forEach((answer, index) => {
      if (answer === questionBank[index].answer) {
        finalScore++;
      }
    });
    return finalScore;
  }
  const score = getScore();
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="container-fluid w-75 w-md-50 card shadow border-0">
          <div className="card-body bg-white text-center">
            <h1 className="mb-4">CHEMISTRY QUIZ</h1>
            <h2>Quiz Completed!</h2>
            <p>
              Your Score: {score}/{questionBank.length}
            </p>
            <div className="d-flex justify-content-between">
              <button onClick={handleRedirect} className="border-0 bg-danger rounded-3">
              See Review
              </button>
              <button onClick={restartQuiz} className="border-0 rounded-3">
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Score;
