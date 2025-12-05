import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <ScrollToTop />
      <Outlet />
    </div>
  );
}

export default App;
