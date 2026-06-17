import React from "react";
import Chemquiz from "./components/Chemquiz";
import Score from "./components/Score";
import Intro from "./components/Intro";
import WrongAnswers from "./components/Review";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/chemquiz" element={<Chemquiz />} />
        <Route path ="/wronganswers" element={<WrongAnswers/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
