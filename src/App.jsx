import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Profile from "./components/Profile.jsx";
import Projects from "./components/Projects.jsx";
import Footer from "./components/Footer.jsx";
import { LangContext } from "./context/LangContext.jsx";
import ApiDemo from "./components/ApiDemo.jsx";


export default function App() {
  const { isDark } = useContext(ThemeContext);
  const { t } = useContext(LangContext);

  return (
    <div
      className={[
        "min-h-screen",
        isDark ? "bg-[#1F1D24] text-[#BFC3CC]" : "bg-white text-slate-900",
      ].join(" ")}
    >
      <Navbar />
      <Hero t={t} />
      <Skills />
      <Profile />
      <Projects />
      <Footer />
      <ApiDemo />
    </div>
  );
}
