// import "./App.css";
// import LoginPage from "./Pages/LoginPage";
// import { createBrowserRouter, Route, RouterProvider } from "react-router-dom";
// import PrivateRoutes from "./Auth/PrivateRoutes";
// import Layout from "./Layout/Layour";
// import StudentManagement from "./Pages/StudentManagement";
// import CreateQuiz from "./Pages/CreateQuiz";

// import QuizSchedule from "./Pages/QuizSchedule";
// import ResultAnalytics from "./Pages/ResultAnalytics";

// import Home from "./Pages/Home";
// import QuizHistory from "./Pages/QuizHistory";
// import Notifications from "./Pages/Notifications";

// function App() {
//   // const [count, setCount] = useState(0)
//   const routes = createBrowserRouter([
//     {
//       path: "/",
//       element: (
//         <PrivateRoutes>
//           <Layout />
//         </PrivateRoutes>
//       ),
//       children: [
//         { path: "/home", element: <Home /> },
//         { path: "/students", element: <StudentManagement /> },
//         { path: "/create-quiz", element: <CreateQuiz /> },
//         { path: "/quiz-schedule", element: <QuizSchedule /> },
//         { path: "/resultsAnalytics", element: <ResultAnalytics /> },
//         { path: "/quizHistory", element: <QuizHistory /> },
//         { path: "/notifications", element: <Notifications /> },
//       ],
//     },
//     { path: "/login", element: <LoginPage /> },
//   ]);

//   return (
//     <>
//       <RouterProvider router={routes} />

//       {/* <NavBar />
//       <LoginPage /> */}
//     </>
//   );
// }

// export default App;



import "./App.css";

import {
    createBrowserRouter,
    RouterProvider,
    Navigate
} from "react-router-dom";

import LoginPage from "./Pages/LoginPage";

import PrivateRoutes from "./Auth/PrivateRoutes";
import Layout from "./Layout/Layour";

import Home from "./Pages/Home";
import StudentManagement from "./Pages/StudentManagement";
import CreateQuiz from "./Pages/CreateQuiz";
import QuizSchedule from "./Pages/QuizSchedule";
import QuizHistory from "./Pages/QuizHistory";
import ResultAnalytics from "./Pages/ResultAnalytics";

import Notifications from "./Pages/Notifications";

const router = createBrowserRouter([

    // PUBLIC ROUTE

    {
        path: "/login",
        element: <LoginPage />
    },

    // PRIVATE ROUTES

    {
        path: "/",
        element: <PrivateRoutes />,

        children: [

            {
                element: <Layout />,

                children: [

                    {
                        index: true,
                        element: <Navigate to="/home" replace />
                    },

                    {
                        path: "home",
                        element: <Home />
                    },

                    {
                        path: "students",
                        element: <StudentManagement />
                    },

                    {
                        path: "create-quiz",
                        element: <CreateQuiz />
                    },

                    {
                        path: "quiz-schedule",
                        element: <QuizSchedule />
                    },

                    {
                        path: "quiz-history",
                        element: <QuizHistory />
                    },

                    {
                        path: "results-analytics",
                        element: <ResultAnalytics />
                    },
                    {
                        path: "notifications",
                        element: <Notifications />
                    }

                ]
            }

        ]
    },

    // UNKNOWN ROUTE

    {
        path: "*",
        element: <Navigate to="/home" replace />
    }

]);

function App() {

    return <RouterProvider router={router} />;

}

export default App;
