import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  PlusCircle,
  List,
  CalendarDays,
  ChartNoAxesCombined,
  Trophy,
  ChevronDown,
  GraduationCap,
} from "lucide-react";


const Sidebar = () => {
  const [quizOpen, setQuizOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Student Management",
      path: "/students",
      icon: Users,
    },
  ];

  return (
    <div className="sidebar">

      <p className="menu-heading">MAIN MENU</p>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            to={item.path}
            key={item.name}
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <Icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        );
      })}

      {/* Quiz Dropdown */}

      <div className="quiz-menu">
        <div className="menu-link" onClick={() => setQuizOpen(!quizOpen)}>
          <ClipboardList size={20} />
          <span>Quiz</span>

          <ChevronDown className={quizOpen ? "rotate" : ""} size={18} />
        </div>

        {quizOpen && (
          <div className="submenu">
            <NavLink to="/create-quiz">
              <PlusCircle size={17} />
              Create Quiz
            </NavLink>

            <NavLink to="/quiz-management">
              <List size={17} />
              Quiz Management
            </NavLink>

            <NavLink to="/quiz-schedule">
              <CalendarDays size={17} />
              Quiz Schedule
            </NavLink>
          </div>
        )}
      </div>

      <NavLink
        to="/results"
        className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }
      >
        <ChartNoAxesCombined size={20} />
        <span>Result & Analytics</span>
      </NavLink>

      <NavLink
        to="/leaderboard"
        className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        }
      >
        <Trophy size={20} />
        <span>Leaderboard Management</span>
      </NavLink>
    </div>
  );
};

export default Sidebar;
