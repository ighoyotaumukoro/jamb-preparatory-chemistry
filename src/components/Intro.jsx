import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Intro = () => {
 const navigate= useNavigate();
  const handleRedirect=()=>{
    navigate('/chemquiz')
  }
  return (
    <>
  
    <div className="d-flex justify-content-center align-items-center vh-100" >
      <div className="container-fluid w-75 w-md-50 card start shadow border-0">
        <div className="card-body bg-white text-center">
          <h2 style={{ fontFamily: "Georgia" }}>
            Welcome to Favtech JAMB Preparatory Chemistry Questions
          </h2>
          <i className="mb-5">"JAMB made easy"</i>
          <p>
            <button onClick={handleRedirect} className="border-0 mt-4 rounded-2" >
              Take Quiz
            </button>
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default Intro;
