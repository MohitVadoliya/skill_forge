import "./App.css";
import LoginPage from "./Pages/LoginPage";
import { createBrowserRouter, Route, RouterProvider } from "react-router-dom";
import PrivateRoutes from "./Auth/PrivateRoutes";
import Layout from "./Layout/Layour";
import Dashboard from "./Pages/Dashboard";
import StudentManagement from "./Pages/StudentManagement";
import CreateQuiz from "./Pages/CreateQuiz";
import QuizManagement from "./Pages/QuizManagement";
import QuizSchedule from "./Pages/QuizSchedule";
import ResultAnalytics from "./Pages/ResultAnalytics";
import Leaderboard from "./Pages/Leaderboard";

function App() {
  // const [count, setCount] = useState(0)
  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <PrivateRoutes>
          <Layout />
        </PrivateRoutes>
      ),
      children: [
        { path: "/dashboard", element: <Dashboard /> },
        { path: "/students", element: <StudentManagement /> },
        { path: "/create-quiz", element: <CreateQuiz /> },
        { path: "/quiz-management", element: <QuizManagement /> },
        { path: "/quiz-schedule", element: <QuizSchedule /> },
        { path: "/results", element: <ResultAnalytics /> },
        { path: "/leaderboard", element: <Leaderboard /> },
      ],
    },
    { path: "/login", element: <LoginPage /> },
  ]);

  return (
    <>
      <RouterProvider router={routes} />

      {/* <NavBar />
      <LoginPage /> */}
    </>
  );
}

export default App;
