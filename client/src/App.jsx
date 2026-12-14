
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Register from "./pages/Register";
import EventDetail from "./pages/EventDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEvents from "./pages/AdminEvents";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Footer1 from "./components/Footer1";

// Jo naya banaya hai
import Contact from "./components/Contact";
import SchedulePage from "./components/SchedulePage";
import RegisterPage from "./components/RegisterPage";
import Sponsors from "./components/sponsers";


import ScrollToTop from "./ScrollToTop";

// Vairagi routes: sirf login ke baad hi dashboard/events dikhen
function ProtectedVairagi({ children }) {
  const token = localStorage.getItem("adminToken");
  if (!token) return <Navigate to="/vairagi/login" replace />;
  return children;
}

function App() {
  const [showRegistrationNotice, setShowRegistrationNotice] = useState(true);

  return (
    <Router>
      <ScrollToTop />
      {showRegistrationNotice && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "16px"
          }}
        >
          <div
            style={{
              position: "relative",
              width: "min(92vw, 560px)",
              background: "#0b0b0f",
              color: "#fff",
              border: "1px solid #2a2a2a",
              borderRadius: "14px",
              padding: "28px 22px 22px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,0.45)"
            }}
          >
            <button
              onClick={() => setShowRegistrationNotice(false)}
              aria-label="Close registration notice"
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "1px solid #3b3b3b",
                background: "#15151c",
                color: "#fff",
                cursor: "pointer",
                fontSize: 18,
                lineHeight: "30px"
              }}
            >
              ×
            </button>

            <h2 style={{ margin: "0 0 10px", fontSize: "1.35rem", color: "#f97316" }}>
              Registrations Closed
            </h2>
            <p style={{ margin: 0, lineHeight: 1.6, color: "#e7e7e7" }}>
              Registrations are currently closed. Please check back later for updates.
            </p>
          </div>
        </div>
      )}
      <div className="shell">
        <Navbar />
        <main className="shell-main">
          <Routes>
            <Route path="/" element={<Home />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/sponsors" element={<Sponsors />} />

            <Route path="/event/:slug" element={<EventDetail />} />
            <Route path="/register/:slug" element={<Register />} />
            <Route path="/vairagi/login" element={<AdminLogin />} />
            <Route path="/vairagi/dashboard" element={<ProtectedVairagi><AdminDashboard /></ProtectedVairagi>} />
            <Route path="/vairagi/events" element={<ProtectedVairagi><AdminEvents /></ProtectedVairagi>} />
          </Routes>
         
          <Footer1 />
        </main>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;