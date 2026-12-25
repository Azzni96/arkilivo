"use client";

import { useState } from "react";
import Link from "next/link";

import { Eye, EyeOff } from "lucide-react";

import type { Translations } from "@/locales/en";

import {
  checkPassword,
  MIN_LENGTH,
  ruleKeys,
} from "@/lib/password";

type Props = {
  auth: Translations["auth"];
};

const fields = [
  "password",
  "confirmPassword",
] as const;

// Enable after connecting authentication
const registrationEnabled = false;

const inputClass =
  "w-full rounded-lg border px-4 py-3 outline-none focus:ring-2";

const normal =
  "border-gray-300 focus:border-teal-600 focus:ring-teal-100";

const error =
  "border-red-500 focus:ring-red-100";

export default function RegisterForm({ auth }: Props) {
  const [values, setValues] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [visible, setVisible] = useState({
    password: false,
    confirmPassword: false,
  });

  // Password validation
  const {
    size,
    rules,
    emailReady,
    valid,
  } = checkPassword(
    values.password,
    values.email
  );

  // Confirm password validation
  const matches =
    values.password === values.confirmPassword;

  const mismatch =
    values.confirmPassword !== "" && !matches;

  // Update input values
  function update(
    field: keyof typeof values,
    value: string
  ) {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  return (
    <div>
      <h1 className="mb-6 text-center text-2xl font-bold">
        {auth.register}
      </h1>

      <form
        method="post"
        className="space-y-5"
        onSubmit={(event) => event.preventDefault()}
      >
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium"
          >
            {auth.email}
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            placeholder="name@example.com"
            value={values.email}
            onChange={(e) =>
              update("email", e.target.value)
            }
            required
            className={inputClass + " " + normal}
          />
        </div>

        {/* Password and confirm password */}
        {fields.map((field) => {
          const first = field === "password";

          const invalid = first
            ? values.password !== "" &&
              emailReady &&
              !valid
            : mismatch;

          const toggle = visible[field]
            ? auth.hidePassword
            : auth.showPassword;

          return (
            <div key={field}>
              <label
                htmlFor={field}
                className="mb-2 block text-sm font-medium"
              >
                {auth[field]}
              </label>

              <div dir="ltr" className="relative">
                <input
                  id={field}
                  name={field}
                  type={
                    visible[field]
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  autoCapitalize="none"
                  spellCheck={false}
                  minLength={MIN_LENGTH}
                  pattern="[!-~]+"
                  required
                  value={values[field]}
                  onChange={(e) =>
                    update(field, e.target.value)
                  }
                  aria-invalid={invalid}
                  aria-describedby={
                    first
                      ? "password-rules"
                      : mismatch
                      ? "password-error"
                      : undefined
                  }
                  className={
                    inputClass +
                    " pr-12 " +
                    (invalid ? error : normal)
                  }
                />

                {/* Show and hide password */}
                <button
                  type="button"
                  aria-label={
                    toggle + " (" + auth[field] + ")"
                  }
                  aria-controls={field}
                  onClick={() =>
                    setVisible((prev) => ({
                      ...prev,
                      [field]: !prev[field],
                    }))
                  }
                  className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-teal-700"
                >
                  {visible[field] ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {/* Password requirements */}
              {first && (
                <ul
                  id="password-rules"
                  className="mt-3 space-y-1 text-sm"
                >
                  {ruleKeys.map((key) => {
                    const pending =
                      !values.password ||
                      (key === "email" && !emailReady);

                    const ok = rules[key];

                    const color = pending
                      ? "text-gray-500"
                      : ok
                      ? "text-teal-700"
                      : "text-red-600";

                    return (
                      <li
                        key={key}
                        className={
                          "flex items-center gap-2 " +
                          color
                        }
                      >
                        <span>
                          {pending
                            ? "○"
                            : ok
                            ? "✓"
                            : "✗"}
                        </span>

                        <span>
                          {auth.passwordRules[key]}
                        </span>

                        {key === "length" && (
                          <bdi dir="ltr">
                            {size} / {MIN_LENGTH}
                          </bdi>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Password mismatch error */}
              {!first && mismatch && (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-2 text-sm text-red-600"
                >
                  {auth.passwordMismatch}
                </p>
              )}
            </div>
          );
        })}

        {/* Register button */}
        <button
          type="submit"
          disabled={
            !registrationEnabled ||
            !valid ||
            !matches
          }
          className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {auth.register}
        </button>

        <p className="text-center text-sm text-gray-600">
          {auth.preview}
        </p>
      </form>

      {/* Login link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        {auth.alreadyHaveAccount}{" "}

        <Link
          href="/login"
          className="font-semibold text-teal-700 hover:underline"
        >
          {auth.login}
        </Link>
      </p>
    </div>
  );
}