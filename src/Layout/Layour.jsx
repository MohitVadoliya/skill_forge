// import Footer from "../Components/Footer";
import NavBar from "../Components/NavBar";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";

function Layout() {
  return (
    <>
      <NavBar />
      <Sidebar />
      <Outlet />
    </>
  );
}
export default Layout;
