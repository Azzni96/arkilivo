import { cookies } from "next/headers";

export const languages = ["en", "fi", "ar"] as const;

export type Language = (typeof languages)[number];

const cookieName = "arkilivo-lang";

function isLanguage(value: unknown): value is Language {
  return languages.some((code) => code === value);
}

export async function getLanguage(): Promise<Language> {
  const value = (await cookies()).get(cookieName)?.value;

  return isLanguage(value) ? value : "en";
}

export async function changeLanguage(data: FormData) {
  "use server";

  const value = data.get("language");

  if (!isLanguage(value)) return;

  const store = await cookies();

  store.set(cookieName, value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
  });
}