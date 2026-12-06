// import { useEffect, useState } from "react";
// import { NavLink, useNavigate } from 'react-router-dom';
// import {
//     CiDark,
//     CiLight
// } from "react-icons/ci";

// import {
//     SiHyperskill
// } from "react-icons/si";

// import {
//     FiUser,
//     FiLogOut,
//     FiChevronDown
// } from "react-icons/fi";

// import "../Styles/NavBar.css";

// export default function NavBar({ onLogout, onEditProfile }) {
//     const navigate = useNavigate();

//     const [theme, setTheme] = useState(
//         () => localStorage.getItem("skillforge-theme") || "dark"
//     );

//     const [profileOpen, setProfileOpen] = useState(false);

//     const [user, setUser] = useState({
//         name: "User",
//         email: "",
//         role: "Student"
//     });

//     // Apply theme and save it
//     useEffect(() => {
//         document.documentElement.setAttribute("data-theme", theme);
//         localStorage.setItem("skillforge-theme", theme);
//     }, [theme]);

//     // Load registered user information
//     useEffect(() => {
//         const savedUser =
//             JSON.parse(localStorage.getItem("user") || "null");

//         if (savedUser) {
//             setUser({
//                 name: savedUser.name || "User",
//                 email: savedUser.email || "",
//                 role: savedUser.role === "admin" ? "Faculty" : "Student"
//             });
//         }
//     }, []);

//     // Dark / Light toggle
//     const handleThemeChange = () => {
//         setTheme((prev) =>
//             prev === "dark" ? "light" : "dark"
//         );
//     };

//     // Profile dropdown
//     const handleProfile = () => {
//         setProfileOpen((prev) => !prev);
//     };

//     // Edit profile
//     const handleEditProfile = () => {
//         setProfileOpen(false);

//         if (onEditProfile) {
//             onEditProfile();
//         }
//     };

//     // Logout
//     // const handleLogout = () => {
//     //     setProfileOpen(false);

//     //     // Remove login session, not registered account
//     //     sessionStorage.removeItem("loggedInUser");

//     //     if (onLogout) {
//     //         onLogout();
//     //     } else {
//     //         window.location.href = "/login";
//     //     }
//     // };
//         const handleLogout = () => {
//         localStorage.removeItem('user');
//         localStorage.clear();
//         navigate('/login');
//     }

//     return (
//         <nav className="navbar">

//             {/* LEFT: LOGO */}

//             <div className="nav-brand">

//                 <div className="nav-logo">
//                     <SiHyperskill />
//                 </div>

//                 <div className="nav-brand-text">
//                     <h2>
//                         Skill<span>Forge</span>
//                     </h2>

//                     <p>Learn • Assess • Grow</p>
//                 </div>

//             </div>


//             {/* RIGHT: ACTIONS */}

//             <div className="nav-actions">

//                 {/* THEME BUTTON */}

//                 <button
//                     type="button"
//                     className="theme-toggle"
//                     onClick={handleThemeChange}
//                     title={
//                         theme === "dark"
//                             ? "Switch to Light Mode"
//                             : "Switch to Dark Mode"
//                     }
//                     aria-label="Change theme"
//                 >
//                     {theme === "dark"
//                         ? <CiLight />
//                         : <CiDark />
//                     }
//                 </button>


//                 {/* PROFILE */}

//                 <div className="profile-wrapper">

//                     <button
//                         type="button"
//                         className={`profile-button ${
//                             profileOpen ? "profile-active" : ""
//                         }`}
//                         onClick={handleProfile}
//                         aria-expanded={profileOpen}
//                     >

//                         <span className="profile-avatar">
//                             {user.name.charAt(0).toUpperCase()}
//                         </span>

//                         <span className="profile-info">
//                             <strong>{user.name}</strong>
//                             <small>{user.role}</small>
//                         </span>

//                         <FiChevronDown
//                             className={`profile-arrow ${
//                                 profileOpen ? "rotate-arrow" : ""
//                             }`}
//                         />

//                     </button>


//                     {/* PROFILE DROPDOWN */}

//                     {profileOpen && (

//                         <div className="profile-dropdown">

//                             <div className="dropdown-user">

//                                 <span className="dropdown-avatar">
//                                     {user.name.charAt(0).toUpperCase()}
//                                 </span>

//                                 <div>
//                                     <h4>{user.name}</h4>
//                                     <p>{user.email}</p>
//                                 </div>

//                             </div>

//                             <div className="dropdown-divider"></div>

//                             <button
//                                 type="button"
//                                 className="dropdown-item"
//                                 onClick={handleEditProfile}
//                             >
//                                 <FiUser />
//                                 Edit Profile
//                             </button>

//                             <button
//                                 type="button"
//                                 className="dropdown-item logout-item"
//                                 onClick={handleLogout}
//                             >
//                                 <FiLogOut />
//                                 Logout
//                             </button>

//                         </div>

//                     )}

//                 </div>

//                 {/* LOGOUT BUTTON */}

//                 {/* <button
//                     type="button"
//                     className="logout-button"
//                     onClick={handleLogout}
//                 >
//                     <FiLogOut />
//                     <span>Logout</span>
//                 </button> */}

//             </div>

//         </nav>
//     );
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CiDark, CiLight } from "react-icons/ci";
import { SiHyperskill } from "react-icons/si";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { IoMenu, IoClose } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";

import "../Styles/NavBar.css";

export default function NavBar({ onMenuClick, menuOpen }) {

    const navigate = useNavigate();

    const [theme, setTheme] = useState(
        () => localStorage.getItem("skillforge-theme") || "dark"
    );

    const [profileOpen, setProfileOpen] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(
                sessionStorage.getItem("loggedInUser") || "null"
            );
        } catch {
            return null;
        }
    });

    // Apply theme globally
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("skillforge-theme", theme);
    }, [theme]);

    // Theme toggle
    const handleTheme = () => {
        setTheme((prev) =>
            prev === "dark" ? "light" : "dark"
        );
    };

    // Logout
    const handleLogout = () => {

        sessionStorage.removeItem("loggedInUser");

        setUser(null);
        setProfileOpen(false);

        navigate("/login", { replace: true });
    };

    return (
        <header className="navbar">

            {/* LEFT SECTION */}

            <div className="nav-left">

                <button
                    type="button"
                    className="menu-toggle"
                    onClick={onMenuClick}
                    aria-label="Toggle sidebar"
                >
                    {menuOpen ? <IoClose /> : <IoMenu />}
                </button>

                <div className="nav-brand">

                    <div className="nav-logo">
                        <SiHyperskill />
                    </div>

                    <div className="nav-brand-text">
                        <h2>
                            Skill<span>Forge</span>
                        </h2>

                        <p>LEARN • PRACTICE • GROW</p>
                    </div>

                </div>

            </div>

            {/* RIGHT SECTION */}

            <div className="nav-actions">

                {/* DARK LIGHT BUTTON */}

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={handleTheme}
                    title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    aria-label="Change theme"
                >
                    {theme === "dark" ? <CiLight /> : <CiDark />}
                </button>

                {/* PROFILE */}

                <div className="profile-wrapper">

                    <button
                        type="button"
                        className={`profile-button ${
                            profileOpen ? "profile-active" : ""
                        }`}
                        onClick={() => setProfileOpen(!profileOpen)}
                        aria-expanded={profileOpen}
                    >

                        <span className="profile-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </span>

                        <span className="profile-info">
                            <strong>{user?.name || "User"}</strong>

                            <small>
                                {user?.role === "admin"
                                    ? "Faculty"
                                    : "Student"}
                            </small>
                        </span>

                        <MdKeyboardArrowDown
                            className={`profile-arrow ${
                                profileOpen ? "rotate-arrow" : ""
                            }`}
                        />

                    </button>

                    {/* PROFILE DROPDOWN */}

                    {profileOpen && (

                        <div className="profile-dropdown">

                            <div className="dropdown-user">

                                <span className="dropdown-avatar">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </span>

                                <div>
                                    <h4>{user?.name || "User"}</h4>
                                    <p>{user?.email || "user@email.com"}</p>
                                </div>

                            </div>

                            <div className="dropdown-divider"></div>

                            <button
                                type="button"
                                className="dropdown-item logout-item"
                                onClick={handleLogout}
                            >
                                <FaSignOutAlt />
                                Logout
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
}

