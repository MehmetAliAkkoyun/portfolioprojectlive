import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
import { LangContext } from "../context/LangContext.jsx";
import Container from "./Container.jsx";

export default function Navbar() {
  const { toggleTheme, isDark } = useContext(ThemeContext);
  const { toggleLang, t, lang } = useContext(LangContext);

  const mutedText = isDark ? "text-slate-400" : "text-slate-500";
  const navText = isDark ? "text-slate-300" : "text-slate-600";
  const divider = isDark ? "text-slate-600" : "text-slate-700";

  return (
    <header className="w-full">
      <Container className="py-8 flex items-center justify-between">
 
        <div
          className={[
            "h-10 w-10 rounded-full flex items-center justify-center",
            isDark ? "bg-[#4731D3]" : "bg-indigo-100",
          ].join(" ")}
        >
          <span
            className={[
              "font-bold inline-block",
              "rotate-20",
              isDark ? "text-indigo-100" : "text-indigo-700",
            ].join(" ")}
          >
            A
          </span>
        </div>

     
        <div className="flex flex-col items-end gap-4">
         
          <div className="flex items-center gap-6">
           
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={["flex items-center gap-2 text-[11px] tracking-wide font-semibold", mutedText].join(" ")}
            >
              <span
                className={[
                  "relative h-5 w-11 rounded-full transition",
                  isDark ? "bg-[#3F3F46]" : "bg-[#4731D3]",
                ].join(" ")}
              >
                <span
                  className={[
                    "absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full transition",
                    isDark ? "left-6.5 bg-[#FBBF24]" : "left-1 bg-white",
                  ].join(" ")}
                />
              </span>

           
              {isDark ? "LIGHT MODE" : "DARK MODE"}
            </button>

            <span className={divider}>|</span>

           
            <button
              onClick={toggleLang}
              className={[
                "text-[11px] tracking-wide font-semibold transition",
                isDark ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-700 hover:text-indigo-800",
              ].join(" ")}
              type="button"
            >
              {lang === "en" ? "TÜRKÇE'YE GEÇ" : "SWITCH TO EN"}
            </button>
          </div>

      
          <nav className="flex items-center gap-10">
            <a href="#skills" className={["text-sm font-medium", navText].join(" ")}>
              {t.nav.skills}
            </a>

            <a href="#projects" className={["text-sm font-medium", navText].join(" ")}>
              {t.nav.projects}
            </a>

            
            <a
              href="#contact"
              className={[
                "h-10 px-6 rounded-md border text-sm font-semibold inline-flex items-center justify-center transition",
                isDark
                  ? "bg-white border-white text-[#4731D3] hover:bg-transparent hover:text-white hover:border-white"
                  : "border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white",
              ].join(" ")}
            >
              {t.nav.hireMe}
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
