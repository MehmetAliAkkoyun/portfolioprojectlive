import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
import Container from "./Container";

export default function Hero({ t }) {
  const { isDark } = useContext(ThemeContext);
  const hero = t?.hero;

  return (
    <section className="pt-10 pb-6">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span
                className={[
                  "h-px w-20",
                  isDark ? "bg-[#3A3742]" : "bg-indigo-600/70",
                ].join(" ")}
              />
              <p className={isDark ? "text-indigo-300 text-sm font-medium" : "text-indigo-600 text-sm font-medium"}>
                {hero?.name}
              </p>
            </div>

            <h1
              className={[
                "font-extrabold text-[56px] leading-[0.92] tracking-[-0.02em]",
                isDark ? "text-[#BFC3CC]" : "text-slate-900",
              ].join(" ")}
            >
              {hero?.title1} <br />
              {hero?.title2}
            </h1>

            <p
              className={[
                "mt-6 max-w-110 text-sm leading-7",
                isDark ? "text-[#9AA0AA]" : "text-slate-500",
              ].join(" ")}
            >
              {hero?.desc}
            </p>

            <div className="mt-8 flex items-center gap-3">
            
              <a
                href="#contact"
                className="h-10 px-6 rounded-md bg-indigo-600 text-white text-sm font-semibold inline-flex items-center justify-center"
              >
                {hero?.cta1}
              </a>

              
              <a
                href={hero?.githubUrl || "#"}
                target={hero?.githubUrl ? "_blank" : undefined}
                rel={hero?.githubUrl ? "noreferrer" : undefined}
                className={[
                  "h-10 px-4 rounded-md text-sm font-semibold inline-flex items-center gap-2",
                  isDark
                    ? "bg-[#2A2730] border border-[#3A3742] text-[#BFC3CC]"
                    : "border border-indigo-600/40 text-indigo-700",
                ].join(" ")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.73.5.75 5.6.75 12.02c0 5.12 3.29 9.46 7.86 11 .58.11.79-.26.79-.57v-2.2c-3.2.71-3.88-1.58-3.88-1.58-.53-1.38-1.28-1.75-1.28-1.75-1.05-.73.08-.72.08-.72 1.16.08 1.77 1.23 1.77 1.23 1.03 1.82 2.7 1.3 3.36.99.1-.77.4-1.3.72-1.6-2.55-.3-5.23-1.32-5.23-5.88 0-1.3.45-2.37 1.2-3.2-.12-.3-.52-1.53.12-3.19 0 0 .98-.32 3.2 1.22.93-.26 1.92-.39 2.9-.39.99 0 1.98.13 2.9.39 2.22-1.54 3.2-1.22 3.2-1.22.64 1.66.24 2.89.12 3.19.75.83 1.2 1.9 1.2 3.2 0 4.57-2.68 5.58-5.24 5.88.41.37.78 1.1.78 2.22v3.29c0 .31.21.68.8.57 4.56-1.54 7.86-5.88 7.86-11C23.25 5.6 18.27.5 12 .5z" />
                </svg>
                {hero?.cta2}
              </a>

              
              <a
                href={hero?.linkedinUrl || "#"}
                target={hero?.linkedinUrl ? "_blank" : undefined}
                rel={hero?.linkedinUrl ? "noreferrer" : undefined}
                className={[
                  "h-10 px-4 rounded-md text-sm font-semibold inline-flex items-center gap-2",
                  isDark
                    ? "bg-[#2A2730] border border-[#3A3742] text-[#BFC3CC]"
                    : "border border-indigo-600/40 text-indigo-700",
                ].join(" ")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C3.88 3.5 3 4.4 3 5.5s.88 2 1.98 2h.02C6.1 7.5 7 6.6 7 5.5S6.1 3.5 5 3.5h-.02zM3.5 8.5h3V21h-3V8.5zM9 8.5h2.9v1.7h.04c.4-.76 1.38-1.56 2.84-1.56C17.9 8.64 19 10.3 19 13v8h-3v-7.1c0-1.7-.6-2.86-2.1-2.86-1.15 0-1.84.8-2.14 1.57-.11.27-.14.65-.14 1.03V21H9V8.5z" />
                </svg>
                {hero?.cta3}
              </a>
            </div>
          </div>

          <div className="flex lg:justify-end">
            <div className={["w-110 h-75 rounded-2xl overflow-hidden", isDark ? "shadow-none" : "shadow-lg"].join(" ")}>
              <img src={hero?.image || "/images/hero.jpg"} alt="hero" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
