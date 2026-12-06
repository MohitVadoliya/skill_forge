// import { IoMdClose } from "react-icons/io";
// import { IoNotifications, IoReorderThreeOutline } from "react-icons/io5";
// import { MdQuiz } from "react-icons/md";
// import { PiStudentFill } from "react-icons/pi";
// import { SiHomepage } from "react-icons/si";
// import { TbReportAnalyticsFilled } from "react-icons/tb";
// import { NavLink } from "react-router-dom";

// export function Sidebar() {
//   return (
//     <div className="sidebar">
//       <div className="sidebar-button">
//         <button className="sidebar-toggle" type="button" aria-label="Toggle Sidebar">
//           <IoReorderThreeOutline />
//           <IoMdClose />
//         </button>
//       </div>
//       <ul className="sidebar-menu">
//         <li>
//           <SiHomepage />
//           <NavLink to="/" className="Link">Home</NavLink>
//         </li>
//         <li>
//           <MdQuiz />
//           Quizzes
//           <ul>
//             <li>
//               <NavLink to="/quizHistory" className="Link">Quiz History</NavLink>
//             </li>
//             <li>
//               <NavLink to="/quizSchedule" className="Link">Quiz Schedule</NavLink>
//             </li>
//             <li>
//               <NavLink to="/createQuiz" className="Link">Create Quiz</NavLink>
//             </li>

//           </ul>
//         </li>
//         <li>
//           <PiStudentFill />
//           <NavLink to="/studentsManagement" className="Link">Students Management</NavLink>
//         </li>
//         <li>
//           <TbReportAnalyticsFilled />
//           <NavLink to="/resultsAnalytics" className="Link">Results & Analytics</NavLink>
//         </li>
//         <li>
//           <IoNotifications />
//           <NavLink to="/notifications" className="Link">Notifications</NavLink>
//         </li>


//       </ul>
//     </div>
//   )
// }

//new 

import { useState } from "react";
import { NavLink } from "react-router-dom";

import { SiHomepage } from "react-icons/si";
import { MdQuiz } from "react-icons/md";
import { PiStudentFill } from "react-icons/pi";
import { TbReportAnalyticsFilled } from "react-icons/tb";
import { IoNotifications } from "react-icons/io5";
import { FaHistory, FaCalendarAlt, FaTrophy } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

import "../Styles/Sidebar.css";

export default function Sidebar({ isOpen, onClose }) {

    const [quizOpen, setQuizOpen] = useState(true);

    let user = null;

    try {
        user = JSON.parse(
            sessionStorage.getItem("loggedInUser") || "null"
        );
    } catch {
        user = null;
    }

    const isFaculty = user?.role === "admin";

    const closeMobile = () => {
        if (onClose) onClose();
    };

    const linkClass = ({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`;

    return (
        <>
            {/* MOBILE OVERLAY */}

            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeMobile}
                />
            )}

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

                {/* SIDEBAR HEADER */}

                <div className="sidebar-header">

                    <span className="sidebar-heading">
                        {isFaculty ? "Faculty Menu" : "Student Menu"}
                    </span>

                </div>

                {/* SIDEBAR MENU */}

                <ul className="sidebar-menu">

                    {/* HOME */}

                    <li>
                        <NavLink
                            to="/home"
                            className={linkClass}
                            onClick={closeMobile}
                        >
                            <SiHomepage />
                            <span>Home</span>
                        </NavLink>
                    </li>

                    {/* QUIZ MENU */}

                    <li>

                        <button
                            type="button"
                            className={`sidebar-link quiz-toggle ${
                                quizOpen ? "expanded" : ""
                            }`}
                            onClick={() => setQuizOpen(!quizOpen)}
                        >

                            <MdQuiz />

                            <span>Quizzes</span>

                            <MdKeyboardArrowDown className="submenu-arrow" />

                        </button>

                        {/* {quizOpen && ( */}

                            <ul className="submenu">

                                {/* {isFaculty ? ( */}

                                    <li>
                                        <NavLink
                                            to="/create-quiz"
                                            className={linkClass}
                                            onClick={closeMobile}
                                        >
                                            <MdQuiz />
                                            <span>Create Quiz</span>
                                        </NavLink>
                                    </li>

                                {/* ) : ( */}

                                    <>
                                        <li>
                                            <NavLink
                                                to="/quiz-history"
                                                className={linkClass}
                                                onClick={closeMobile}
                                            >
                                                <FaHistory />
                                                <span>Quiz History</span>
                                            </NavLink>
                                        </li>

                                        <li>
                                            <NavLink
                                                to="/quiz-schedule"
                                                className={linkClass}
                                                onClick={closeMobile}
                                            >
                                                <FaCalendarAlt />
                                                <span>Quiz Schedule</span>
                                            </NavLink>
                                        </li>
                                    </>

                                {/* ) */}
                                {/* } */}

                            </ul>

                        {/* )} */}

                    </li>

                    {/* FACULTY ONLY */}

                    {/* {isFaculty && ( */}

                        <>
                            <li>
                                <NavLink
                                    to="/students"
                                    className={linkClass}
                                    onClick={closeMobile}
                                >
                                    <PiStudentFill />
                                    <span>Student Management</span>
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/results-analytics"
                                    className={linkClass}
                                    onClick={closeMobile}
                                >
                                    <TbReportAnalyticsFilled />
                                    <span>Results & Analytics</span>
                                </NavLink>
                            </li>
                        </>

                    {/* )} */}

                    {/* STUDENT ONLY */}

                    {/* {!isFaculty && (

                        <li>
                            <NavLink
                                to="/leaderboard"
                                className={linkClass}
                                onClick={closeMobile}
                            >
                                <FaTrophy />
                                <span>Leaderboard</span>
                            </NavLink>
                        </li>

                    )} */}

                    {/* NOTIFICATIONS */}

                    <li>
                        <NavLink
                            to="/notifications"
                            className={linkClass}
                            onClick={closeMobile}
                        >
                            <IoNotifications />
                            <span>Notifications</span>
                        </NavLink>
                    </li>

                </ul>

                {/* SIDEBAR FOOTER */}

                <div className="sidebar-footer">

                    <div className="footer-logo">
                        <span>SF</span>

                        <div>
                            <strong>SkillForge</strong>
                            <small>Skill Assessment Platform</small>
                        </div>
                    </div>

                </div>

            </aside>
        </>
    );
}
