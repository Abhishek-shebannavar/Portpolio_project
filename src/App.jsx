import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Publications from "./pages/Publications";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";

export default function App() {
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("portfolio-theme-v2") || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme-v2", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="page-shell">
        <Home />
        <About />
        <Experience />
        <Projects />
        <Publications />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} theme={theme} />
    </>
  );
}
