import { createContext, useMemo, useState } from "react";
import content from "../data/content.json";

export const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState("tr"); 

  const toggleLang = () => {
    setLang((prev) => (prev === "tr" ? "en" : "tr"));
  };

  const t = useMemo(() => content[lang], [lang]);

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}
