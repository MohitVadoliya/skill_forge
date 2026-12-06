// import NavBar from "../Components/NavBar";
// import { Outlet } from "react-router-dom";

// function Layout() {
//   return (
//     <>
//       <NavBar />
      
//       <Outlet />
//     </>
//   );
// }
// export default Layout;



import { useState } from "react";

import NavBar from "../Components/NavBar";
import Sidebar from "../Components/Sidebar";

import { Outlet } from "react-router-dom";
import "./Layout.css";
function Layout() {

    const [menuOpen, setMenuOpen] = useState(false);

    const handleMenuClick = () => {
        setMenuOpen((prev) => !prev);
    };

    const closeSidebar = () => {
        setMenuOpen(false);
    };

    return (

        <div className="dashboard-layout">

            <NavBar
                onMenuClick={handleMenuClick}
                menuOpen={menuOpen}
            />

            <div className="dashboard-body">

                <Sidebar
                    isOpen={menuOpen}
                    onClose={closeSidebar}
                />

                <main className="dashboard-content">
                    <Outlet />
                </main>

            </div>

        </div>

    );
}

export default Layout;
