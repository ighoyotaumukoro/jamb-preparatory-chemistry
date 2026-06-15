import React from "react";
import { useState } from "react";
import Score from "../components/Score";

function Chemquiz() {
  const questionBank = [
    {
      number: "1",
      question:
        "Sodium is an atom that belongs to group one, find the mass in grams of one sodium atom",
      options: ["0.0038g", "0.038g", "0.38g", "0.5g"],
      answer: "0.0038g",
    },

    {
      number: "2",
      question:
        "How many moles of K+ are present in 250cm3 of a 0.3molar of K2CO3 solution?",
      options: ["0.006m", "0.0035m", "0.15m", "23m"],
      answer: "0.15m",
    },

    {
      number: "3",
      question: "Calculate the pH of 0.000001M solution of HNO3",
      options: ["3.00", "2.00", "6.00", "5.00"],
      answer: "6.00",
    },
    {
      number: "4",
      question: "Calculate the molar mass of CaCO3",
      options: ["200g", "100g", "189g", "105g"],
      answer: "100g",
    },

    {
      number: "5",
      question: "Balance the equation: HCL + Ca --> CaCl2 + H2 ",
      options: [
        "2HCl + Ca --> CaCl2 + H2",
        "3HCl + Ca --> CaCl2 + H2",
        "HCl + Ca --> 4CaCl2 + H2",
        "8HCl + Ca --> 3CaCl2 + H2",
      ],
      answer: "2HCl + Ca --> CaCl2 + H2",
    },

    {
      number: "6",
      question:
        "1g of CaCl2 dissolved in 50cm3 of water causes a rise in temperature of 3.4oc. The heat of reaction for CaCl2 in kJ per mole is;",
      options: ["80kJ", "71.7kJ", "20kJ", "81.7kJ"],
      answer: "71.7kJ",
    },

    {
      number: "7",
      question:
        "25cm3 of a solution of KOH containing 0.015mole of the base in 250cm3 of solution were neutralized by 24.5cm3 of a dibasic acid H2X solution which contains 5.2g of acid per dm3 using methyl orange as indicator. Calculate respectively, the molarity of the acidic solution,the molar mass of the acid and the percentage by mass of X in H2X",

      options: ["0.006mol/dm3,167g/mole,98.8% respectively", "0.03mol/dm3,167g/mole,98.8% respectively", "0.003mol/dm3,168g/mole,99.8% respectively", "0.03mol/dm3,166g/mole,100%% respectively"],
      answer: "0.03mol/dm3,167g/mole,98.8% respectively",
    },

    {
      number: "8",
      question:
        "The solubility measured for acetate is 2.0 x 10-3mol/dm3. Calculate the solubility product of this salt",
      options: ["4x10-6mol/dm6", "4x10-6mol/dm3", "6x10-6mol/dm6", "6x10-6mol/dm3"],
      answer: "4x10-6mol/dm6",
    },

    {
      number: "9",
      question:
        "10cm3 of CO is mixed and sparked with 100cm3 of air containing 21% oxygen. If the volume is measured at S.T.P, calculate the volume of the resulting gases",
      options: ["124cm3", "120cm3", "22.4cm3", "105cm3"],
      answer: "105cm3",
    },

    {
      number: "10",
      question:
        "Given that the pH of a solution is 7.5. Calculate the [H+]",
      options: ["2.5x10-8", "2x10-4", "3x10-8", "2.8x10-4"],
      answer: "3x10-8",
    },
  ];
  const initialAnswers = [null, null, null, null, null, null];
  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const selectedAnswer = userAnswers[currentQuestion]; //null, option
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
  function restartQuiz() {
    setUserAnswers(initialAnswers);
    setCurrentQuestion(0);
    setQuizSubmitted(false);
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

  return (
    <>
     
      <div className="app-container mt-5  card shadow border-0">
        <div className="card-body  "style={{fontFamily:"Georgia"}}>
          <h1 className="mb-4 fw-bold">CHEMISTRY QUIZ</h1>
          <h2 className="fw-bold mb-5">Question {questionBank[currentQuestion].number}</h2>
          <div className="text-start">
            <p className="question mb-4">{questionBank[currentQuestion].question}</p>
            {questionBank[currentQuestion].options.map((option) => (
              <p
                className={ 
                  "options mt-2" + (selectedAnswer === option ? " selected" : "")
                }
                onClick={() => handleSelectedOption(option)}
              >
                {" "}
                {option}{" "}
              </p>
            ))}

            <div className="justify-content-between d-flex">
              <button
                onClick={goToPrev}
                disabled={currentQuestion === 0}
                className="prev rounded-3"
              >
                Previous
              </button>
              <button
                onClick={goToNext}
                disabled={!selectedAnswer}
                className="rounded-3"
              >
                {currentQuestion === questionBank.length - 1
                  ? "Submit Quiz"
                  : "Next"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Chemquiz;
