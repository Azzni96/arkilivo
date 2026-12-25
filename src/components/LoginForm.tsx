"use client";

import { useState } from "react";
import Link from "next/link";

import { Eye, EyeOff } from "lucide-react";

import type { Translations } from "@/locales/en";

type Props = {
  auth: Translations["auth"];
};

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100";

export default function LoginForm({ auth }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <h1 className="mb-6 text-center text-2xl font-bold">
        {auth.login}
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
            dir="ltr"
            placeholder="name@example.com"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium"
          >
            {auth.password}
          </label>

          <div className="relative" dir="ltr">
            <input
              id="password"
              name="password"
              type={visible ? "text" : "password"}
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              required
              className={inputClass + " pr-12"}
            />

            <button
              type="button"
              onClick={() =>
                setVisible((prev) => !prev)
              }
              aria-label={
                visible
                  ? auth.hidePassword
                  : auth.showPassword
              }
              aria-controls="password"
              className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-teal-700"
            >
              {visible ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Login button */}
        <button
          type="submit"
          disabled
          className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {auth.login}
        </button>

        <p className="text-center text-sm text-gray-600">
          {auth.preview}
        </p>
      </form>

      {/* Register link */}
      <p className="mt-6 text-center text-sm text-gray-600">
        {auth.noAccount}{" "}

        <Link
          href="/register"
          className="font-semibold text-teal-700 hover:underline"
        >
          {auth.register}
        </Link>
      </p>
    </div>
  );
}