import React from "react";
import { Link } from "react-router-dom";
import Chemquiz from "./Chemquiz";
import { useState } from "react";
function Intro() {
  const [started, setStarted] = useState(false);
  if (started) {
    return <Chemquiz />;
  }
  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="container-fluid w-75 w-md-50 card shadow border-0">
          <div className="card-body bg-white text-center">
        <h2 style={{fontFamily:"Georgia"}}>Welcome to Favtech JAMB Preparatory Chemistry Questions</h2>
        <i className="mb-5">"JAMB made easy"</i>
        <p>
        <button className="mt-4 rounded-2" onClick={() => setStarted(true)}>Start Quiz</button>
        </p>
        </div>
      </div>
      </div>
    </>
  );
}
export default Intro;
