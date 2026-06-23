import Utils from "../../../infrastructure/shared/Utils.js";

type LocaleMap = Record<string, Record<string, any>>;

const useTranslation = function <TBaseLocale>(currentLanguage: string | undefined, translations: LocaleMap = {}) {
  const merged: LocaleMap = {};
  const allLanguages = new Set([...Object.keys(translations)]);

  allLanguages.forEach((lang) => {
    merged[lang] = {
      ...translations[lang],
    };
  });

  const t = (key: Extract<keyof TBaseLocale, string>, ...args: any[]) => {
    return Utils.StringFormat(merged[currentLanguage ?? "tr"][key], ...args) ?? "";
  };

  return { t, currentLanguage };
};

export default useTranslation;
