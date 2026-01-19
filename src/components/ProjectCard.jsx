import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function ProjectCard({ project, t }) {
  const { isDark } = useContext(ThemeContext);

  return (
    <article>
      <div className={isDark ? "bg-transparent" : "bg-slate-100"}>
        <img
          src={project.image}
          alt={project.title}
          className="h-37.5 w-full object-cover"
        />
      </div>

      <h3 className={["mt-5 text-2xl font-medium", isDark ? "text-indigo-300" : "text-indigo-600"].join(" ")}>
        {project.title}
      </h3>

      <p className={["mt-3 text-sm leading-5", isDark ? "text-[#9AA0AA]" : "text-slate-500"].join(" ")}>
        {project.desc}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={[
              "h-7 px-3 text-xs font-medium inline-flex items-center rounded-sm",
              isDark
                ? "border border-[#3A3742] text-[#BFC3CC] bg-[#2A2730]"
                : "border border-indigo-600 text-indigo-600",
            ].join(" ")}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between text-sm">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={[
            "font-medium underline underline-offset-4",
            isDark ? "text-[#BFC3CC]" : "text-indigo-600",
          ].join(" ")}
        >
          Github
        </a>

        <a
          href={project.site}
          target="_blank"
          rel="noreferrer"
          className={[
            "font-medium underline underline-offset-4",
            isDark ? "text-[#BFC3CC]" : "text-indigo-600",
          ].join(" ")}
        >
          {t?.projects?.labels?.site || "View Site"}
        </a>
      </div>
    </article>
  );
}
