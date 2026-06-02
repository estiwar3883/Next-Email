import Link from "next/link";
import { Chip } from "@heroui/react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 dark:bg-slate-950">
      <section className="w-full max-w-3xl">
        <Chip color="success" variant="soft">Next Email Auth</Chip>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Autenticacion full stack con JWT, MongoDB y Nodemailer.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Registro, login, cookies httpOnly, rutas protegidas y endpoint para
          enviar emails.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="rounded-md bg-slate-950 px-5 py-3 text-center font-semibold text-white transition hover:bg-slate-800"
            href="/register"
          >
            Crear cuenta
          </Link>
          <Link
            className="rounded-md border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
            href="/login"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}
