import {
  changeLanguage,
  getLanguage,
  languages,
} from "@/lib/language";

const names = {
  en: "English",
  fi: "Suomi",
  ar: "العربية",
};

export default async function LanguageSwitcher() {
  const current = await getLanguage();

  return (
    <form
      action={changeLanguage}
      dir="ltr"
      className="flex gap-1"
    >
      {languages.map((code) => (
        <button
          key={code}
          type="submit"
          name="language"
          value={code}
          lang={code}
          aria-pressed={current === code}
          className="cursor-pointer rounded-lg px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 aria-pressed:bg-teal-700 aria-pressed:text-white"
        >
          {names[code]}
        </button>
      ))}
    </form>
  );
}