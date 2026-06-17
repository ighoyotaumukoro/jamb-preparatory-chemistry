import React, { useState, useEffect } from "react";
import Score from "../components/Score";
import QuestionandAnswer from "../components/QuestionandAnswer";

function Chemquiz() {
  const questionBank = QuestionandAnswer();
  const initialAnswers = new Array(questionBank.length).fill(null);

  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800);

  const selectedAnswer = userAnswers[currentQuestion];

  useEffect(() => {
    if (!quizStarted || quizSubmitted) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          setQuizSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [quizStarted, quizSubmitted]);

  function handleSelectedOption(option) {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = option;
    setUserAnswers(newUserAnswers);
  }

  function goToPrev() {
    if (currentQuestion > 0) setCurrentQuestion(currentQuestion - 1);
  }

  function goToNext() {
    if (currentQuestion === questionBank.length - 1) {
      setQuizSubmitted(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function startQuiz() {
    setQuizStarted(true);
    setQuizSubmitted(false);
    setCurrentQuestion(0);
    setTimeLeft(1800);
  }


 
  function restartQuiz() {
    setUserAnswers(initialAnswers);
    setCurrentQuestion(0);
    setQuizSubmitted(false);
    setQuizStarted(false);
    setTimeLeft(1800);
  }

  if (quizSubmitted) {
    return (
      <Score
        userAnswers={userAnswers}
        questionBank={questionBank}
        restartQuiz={restartQuiz}
      />
    );
  }

  if (!quizStarted) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100" >
      <div className="container-fluid  card start shadow border-0">
        <div className="card-body bg-white text-start " style={{ fontFamily: "intel" }}>
          <h1 className="mb-4 fw-bold text-center">Instruction</h1>
          <h5>
            There are total of 50 JAMB past questions in this quiz. It is a
            timed quiz and you are expected to finish the quiz within 30 minutes. Failure
            to do that, will lead to automatic submit.
          </h5>
          <h5 className="my-5 text-start">Click the button below to start the quiz.</h5>
          <button onClick={startQuiz} className=" border-0 rounded-3">
            Start Quiz
          </button>
        </div>
      </div>
      </div>
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="app-container mt-5 card shadow border-0  w-100">
      <div className="card-body"style={{fontFamily:"Inter"}}>
        <div className="align-items-center mb-4">
          <h1 className="fw-bold">CHEMISTRY QUIZ</h1>
          <div className="timer fw-bold position-absolute end-0 ">Time left: {formattedTime}</div>
        </div>
        <h2 className="fw-bold mb-5" >
          Question {questionBank[currentQuestion].number}
        </h2>
        <div className="text-start">
          <p className="question mb-4 h4" style={{color:"rgb(7, 72, 211)"}}>
            {questionBank[currentQuestion].question}
          </p>
          {questionBank[currentQuestion].options.map((option) => (
            <p
              key={option}
              className={
                "options mt-2" + (selectedAnswer === option ? " selected" : "")
              }
              onClick={() => handleSelectedOption(option)}
            >
              {option}
            </p>
          ))}

          <div className="justify-content-between d-flex">
            <button
              onClick={goToPrev}
              disabled={currentQuestion === 0}
              className="prev rounded-3 border-0"
            >
              Previous
            </button>
            <button
              onClick={goToNext}
              disabled={!selectedAnswer}
              className="rounded-3 border-0"
            >
              {currentQuestion === questionBank.length - 1
                ? "Submit Quiz"
                : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chemquiz;
