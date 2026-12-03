// import "./App.css";

// function App() {
//   // const [count, setCount] = useState(0)

//   return (
//     <>
//       <NavBar />
//
//     </>
//   );
// }

// export default App;

//
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./Components/NavBar";
import LoginPage from "./Pages/LoginPage";
import Sidebar from "./Components/Sidebar";

import Dashboard from "./Pages/Dashboard";
import StudentManagement from "./Pages/StudentManagement";
import CreateQuiz from "./Pages/CreateQuiz";
import QuizManagement from "./Pages/QuizManagement";
import QuizSchedule from "./Pages/QuizSchedule";
import ResultAnalytics from "./Pages/ResultAnalytics";
import Leaderboard from "./Pages/Leaderboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <NavBar />

        <Sidebar />
        <LoginPage />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/students" element={<StudentManagement />} />

            <Route path="/create-quiz" element={<CreateQuiz />} />

            <Route path="/quiz-management" element={<QuizManagement />} />

            <Route path="/quiz-schedule" element={<QuizSchedule />} />

            <Route path="/results" element={<ResultAnalytics />} />

            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
