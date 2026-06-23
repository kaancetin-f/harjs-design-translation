import { useContext } from "react";
import { LanguageContext } from "../contexts/Language.js";

const useLanguage = () => useContext(LanguageContext);

export default useLanguage;
