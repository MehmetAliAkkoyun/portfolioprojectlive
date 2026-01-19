import { useContext } from "react";
import { LangContext } from "../context/LangContext.jsx";
import { ThemeContext } from "../context/ThemeContext.jsx";
import Container from "./Container.jsx";

export default function Footer() {
  const { t } = useContext(LangContext);
  const { isDark } = useContext(ThemeContext);

  return (
    <footer id="contact" className="w-full">
      <Container className="pb-16">
        <div
          className={[
            "mx-auto max-w-260 rounded-2xl px-10 py-16",
            isDark
              ? "bg-linear-to-br from-[#0E0E11] via-[#121216] to-[#0B0B0E]"
              : "bg-slate-50",
          ].join(" ")}
        >
          <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          
            <div>
              <h3
                className={[
                  "text-3xl md:text-4xl font-semibold leading-[1.2] max-w-xl",
                  isDark ? "text-[#C9D1D9]" : "text-slate-900",
                ].join(" ")}
              >
                {t.footer.title}
              </h3>

              <a
                href={`mailto:${t.footer.email}`}
                className={[
                  "mt-8 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4",
                  isDark ? "text-[#FCA5A5]" : "text-rose-600",
                ].join(" ")}
              >
                <span aria-hidden="true">👉</span>
                {t.footer.email}
              </a>
            </div>

            
            <div
              className={[
                "flex items-center gap-6 text-sm font-semibold",
                isDark ? "text-[#9CA3AF]" : "text-slate-700",
              ].join(" ")}
            >
              <a href="#" className="hover:opacity-80">
                {t.footer.links.blog}
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className={[
                  "hover:opacity-80",
                  isDark ? "text-[#34D399]" : "text-emerald-600",
                ].join(" ")}
              >
                {t.footer.links.github}
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className={[
                  "hover:opacity-80",
                  isDark ? "text-[#38BDF8]" : "text-blue-600",
                ].join(" ")}
              >
                {t.footer.links.linkedin}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

