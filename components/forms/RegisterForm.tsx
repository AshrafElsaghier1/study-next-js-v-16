"use client";

import { Form, Formik, useField, type FormikHelpers } from "formik";
import { useState } from "react";
import { registerSchema } from "@/_lib/validation/register";
import type { FormValues } from "@/types/forms";

const initialValues: FormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const inputBase =
  "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500/40 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500";
const inputIdle = "border-slate-300 dark:border-slate-700";
const inputInvalid = "border-red-500 dark:border-red-400";

type TextFieldProps = {
  name: keyof FormValues;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
};

function TextField({
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  hint,
}: TextFieldProps) {
  const [field, meta] = useField<string>(name);

  const hasError = meta.touched && Boolean(meta.error);
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const describedBy = [hint ? hintId : null, hasError ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>

      <input
        {...field}
        id={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={hasError}
        aria-describedby={describedBy || undefined}
        className={`${inputBase} ${hasError ? inputInvalid : inputIdle}`}
      />

      {hint ? (
        <p
          id={hintId}
          className="mt-1 text-xs text-slate-500 dark:text-slate-400"
        >
          {hint}
        </p>
      ) : null}

      {hasError ? (
        <p id={errorId} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {meta.error}
        </p>
      ) : null}
    </div>
  );
}

function readErrorMessage(payload: unknown): string | null {
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("message" in payload)
  ) {
    return null;
  }

  const { message } = payload as { message?: unknown };

  return typeof message === "string" && message.trim() !== "" ? message : null;
}

export function RegisterForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(
    values: FormValues,
    helpers: FormikHelpers<FormValues>,
  ) {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.status === 201) {
        helpers.resetForm();
        setSuccessMessage("Your account was created. You can sign in now.");
        return;
      }

      const payload: unknown = await response.json().catch(() => null);
      setServerError(
        readErrorMessage(payload) ??
          "We could not create your account. Please try again.",
      );
    } catch {
      setServerError(
        "We could not reach the server. Check your connection and try again.",
      );
    } finally {
      helpers.setSubmitting(false);
    }
  }
  return (
    <Formik<FormValues>
      initialValues={initialValues}
      validationSchema={registerSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form noValidate className="space-y-5">
          {successMessage ? (
            <div
              role="status"
              className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              {successMessage}
            </div>
          ) : null}

          {serverError ? (
            <div
              role="alert"
              className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
            >
              {serverError}
            </div>
          ) : null}

          <TextField
            name="fullName"
            label="Full name"
            autoComplete="name"
            placeholder="Ada Lovelace"
          />
          <TextField
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="ada@example.com"
          />
          <TextField
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters."
          />
          <TextField
            name="confirmPassword"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500/40 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
