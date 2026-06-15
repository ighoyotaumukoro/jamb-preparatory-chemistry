function Score({ questionBank, userAnswers, restartQuiz }) {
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
            <button onClick={restartQuiz} className="rounded-3">
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Score;
