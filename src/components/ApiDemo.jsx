import { useContext, useEffect } from "react";
import { LangContext } from "../context/LangContext.jsx";
import { API } from "../services/api.js";
import { mockTR, mockEN } from "../data/data.js";

export default function ApiDemo() {
  console.log("ApiDemo mounted ✅"); 

  const { lang } = useContext(LangContext);

  useEffect(() => {
    console.log("ApiDemo useEffect fired ✅ lang:", lang); 

    async function sendMock() {
      try {
        const payload = lang === "tr" ? mockTR : mockEN;
        const res = await API.post("/users", payload);

        console.log("AXIOS API RESPONSE ✅", res.data);
      } catch (err) {
        console.error("AXIOS API ERROR ❌", err);
      }
    }

    sendMock();
  }, [lang]);

  return null;
}
