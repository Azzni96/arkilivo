import type { Translations } from "./en";

const fi: Translations = {
  common: {
    save: "Tallenna",
    cancel: "Peruuta",
    edit: "Muokkaa",
    delete: "Poista",
    add: "Lisää",
    back: "Takaisin",
  },

  navigation: {
    workspace: "Työtila",
    dashboard: "Etusivu",
    medication: "Lääkkeet",
    print: "Tulostus",
    profile: "Profiili",
    settings: "Asetukset",
  },

  auth: {
    login: "Kirjaudu sisään",
    register: "Luo käyttäjätili",
    logout: "Kirjaudu ulos",
    email: "Sähköpostiosoite",
    password: "Salasana",
    forgotPassword: "Unohditko salasanasi?",
    showPassword: "Näytä salasana",
    hidePassword: "Piilota salasana",
    noAccount: "Eikö sinulla ole vielä tiliä?",
    confirmPassword: "Vahvista salasana",
    passwordMismatch: "Salasanat eivät täsmää",
    alreadyHaveAccount: "Onko sinulla jo tili?",

    preview:
      "Esikatselu. Kirjautuminen ja rekisteröityminen eivät ole vielä käytössä.",

passwordRules: {
  length: "Pituus / vähimmäispituus",
  letter: "Vähintään yksi iso kirjain (A-Z)",
  digit: "Vähintään yksi numero (0-9)",
  symbol: "Vähintään yksi erikoismerkki (! @ # $ %)",
  englishOnly: "Vain kirjaimet A-Z, a-z, numerot ja ASCII-erikoismerkit",
  email: "Ei kolmen merkin jaksoja sähköpostiosoitteesta",
},
  },
};

export default fi;