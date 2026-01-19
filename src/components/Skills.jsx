import { useContext } from "react";
import { LangContext } from "../context/LangContext.jsx";
import { ThemeContext } from "../context/ThemeContext.jsx";
import Container from "./Container.jsx";

export default function Skills() {
  const { t } = useContext(LangContext);
  const { isDark } = useContext(ThemeContext);

  return (
    <section id="skills" className="w-full">
      <Container className="pt-16 pb-8">
        <h2 className={["text-3xl md:text-4xl font-extrabold", isDark ? "text-[#BFC3CC]" : "text-slate-900"].join(" ")}>
          {t.skills.title}
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {t.skills.items.map((item) => (
            <div key={item.title}>
              <h3 className={["text-lg font-bold", isDark ? "text-indigo-300" : "text-indigo-600"].join(" ")}>
                {item.title}
              </h3>
              <p className={["mt-3 text-sm leading-5", isDark ? "text-[#9AA0AA]" : "text-slate-500"].join(" ")}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className={["mt-16 h-px w-full", isDark ? "bg-[#3A3742]" : "bg-[#BAB2E7]"].join(" ")} />
      </Container>
    </section>
  );
}
