import { LoginForm } from "@/components/forms/LoginForm";
import type { Metadata } from "next";
import Link from "next/link";
 
export const metadata: Metadata = {
title: "Sign in",
description: "Sign in to your account.",
};

export default function LoginPage() {
return (
<main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
<div className="w-full max-w-md">
<div className="mb-6">
<h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
Sign in
</h1>
<p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
Enter your email and password to continue.
</p>
</div>

<div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
<LoginForm />
</div>

<p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
Don&apos;t have an account?{" "}
<Link
href="/register"
className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700 dark:text-slate-100 dark:hover:text-slate-300"
>
Create one
</Link>
</p>
</div>
</main>
);
}