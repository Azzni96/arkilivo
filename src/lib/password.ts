export const MIN_LENGTH = 10;

export const ruleKeys = [
  "length",
  "letter",
  "digit",
  "symbol",
  "englishOnly",
  "email",
] as const;

function forComparison(value: string) {
  const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";

  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[٠-٩۰-۹]/g, (d) =>
      String(digits.indexOf(d) % 10)
    )
    .replace(/[^\p{L}\p{Nd}]/gu, "");
}

function containsEmailPart(
  password: string,
  email: string
) {
  const candidate = forComparison(password);
  const address = forComparison(email);

  if (address && candidate.includes(address)) {
    return true;
  }

  const [user, domain = ""] = email.split("@");

  const hosts = domain.split(".");

  if (hosts.length > 1) {
    hosts.pop();
  }

  return [user, ...hosts].some((part) => {
    const chars = Array.from(forComparison(part));

    for (let i = 0; i + 3 <= chars.length; i++) {
      const fragment = chars
        .slice(i, i + 3)
        .join("");

      if (candidate.includes(fragment)) {
        return true;
      }
    }

    return false;
  });
}

export function checkPassword(
  password: string,
  email: string
) {
  const size = Array.from(password).length;

  const address = email.trim();

  const emailReady =
    /^[^\s@]+@[^\s@]+$/u.test(address);

  const rules = {
    length: size >= MIN_LENGTH,

    letter: /[A-Z]/.test(password),

    digit: /[0-9]/.test(password),

    symbol:
      /[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]/.test(password),

    englishOnly: /^[!-~]+$/.test(password),

    email:
      emailReady &&
      !containsEmailPart(password, address),
  };

  return {
    size,
    rules,
    emailReady,
    valid: ruleKeys.every((key) => rules[key]),
  };
}