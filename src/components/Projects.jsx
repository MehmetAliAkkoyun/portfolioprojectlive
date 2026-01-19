import { useContext } from "react";
import { LangContext } from "../context/LangContext.jsx";
import { ThemeContext } from "../context/ThemeContext.jsx";
import Container from "./Container.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  const { t } = useContext(LangContext);
  const { isDark } = useContext(ThemeContext);

  return (
    <section id="projects" className="w-full">
      <Container className="py-16">
       
        <h2
          className={[
            "font-inter font-semibold text-[48px] leading-12 tracking-[0]",
            isDark ? "text-slate-200" : "text-slate-900",
          ].join(" ")}
        >
          {t.projects.title}
        </h2>

        
        <div className="mt-12 grid gap-14 md:grid-cols-3">
          {t.projects.items.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              t={t}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
