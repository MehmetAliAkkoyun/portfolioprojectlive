import { useContext } from "react";
import { LangContext } from "../context/LangContext.jsx";
import { ThemeContext } from "../context/ThemeContext.jsx";
import Container from "./Container";

export default function Profile() {
  const { t } = useContext(LangContext);
  const { isDark } = useContext(ThemeContext);
  const profile = t?.profile;

  return (
    <section className="w-full">
      <Container className="pt-6 pb-0">
        <h2 className={["font-sans text-5xl md:text-5xl font-bold mb-10", isDark ? "text-[#BFC3CC]" : "text-slate-900"].join(" ")}>
          {profile?.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h3 className={["font-semibold text-2xl mb-6", isDark ? "text-indigo-300" : "text-indigo-600"].join(" ")}>
              {profile?.leftTitle}
            </h3>

            <div className="grid grid-cols-[160px_1fr] gap-y-4 text-sm">
              {profile?.rows?.map((row) => (
                <div key={row.k} className="contents">
                  <div className={["font-bold", isDark ? "text-[#BFC3CC]" : "text-slate-900"].join(" ")}>{row.k}</div>
                  <div className={["font-inter", isDark ? "text-[#BFC3CC]" : "text-slate-900"].join(" ")}>{row.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className={["font-semibold text-2xl mb-6", isDark ? "text-indigo-300" : "text-indigo-600"].join(" ")}>
              {profile?.aboutTitle}
            </h3>

            <p className={["text-sm leading-6 max-w-105", isDark ? "text-[#9AA0AA]" : "text-slate-500"].join(" ")}>
              {profile?.about}
            </p>
          </div>
        </div>

        <div className={["h-px w-full mt-16", isDark ? "bg-[#3A3742]" : "bg-[#BAB2E7]"].join(" ")} />
      </Container>
    </section>
  );
}
