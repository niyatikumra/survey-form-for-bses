import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import "../styles/layout.css";

export default function Layout() {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="blue-header">
        <div className="page-container">
          <h1 className="page-heading">Survey Form</h1>
        </div>
      </div>

      <main className="app-content">
        <div className="page-container">
          <Outlet />   {/* 🔥 ROUTES YAHAN RENDER HONGE */}
        </div>
      </main>

      <Footer />
    </div>
  );
}
