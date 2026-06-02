"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { WithIcons } from "@/components/switch";

export default function LoginPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });
    const data = await response.json();

    setLoading(false);

    if (!response.ok) {
      setMessage(data.message ?? "Could not login.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 dark:bg-slate-950">
      <Card className="w-full max-w-md border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
        <CardContent className="p-8">
          <div className="mb-8">
            <div className="mb-8 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
                Acceso privado
              </p>

              <WithIcons />
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
              Inicia sesion
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Entra con tu email y password para abrir el dashboard.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <TextField isRequired name="email" type="email">
              <Label className="text-sm font-medium text-slate-800 dark:text-slate-200">Email</Label>
              <Input
                autoComplete="email"
                className="bg-white text-slate-950 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
                placeholder="tu@email.com"
              />
            </TextField>

            <TextField isRequired name="password" type="password">
              <Label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Password
              </Label>
              <Input
                autoComplete="current-password"
                className="bg-white text-slate-950 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
                placeholder="Tu password"
              />
            </TextField>

            {message ? (
              <Alert status="danger">
                {message}
              </Alert>
            ) : null}

            <Button
              className="font-semibold"
              fullWidth
              isDisabled={loading}
              variant="primary"
              type="submit"
            >
              {loading ? "Entrando..." : "Login"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
            No tienes cuenta?{" "}
            <Link className="font-semibold text-teal-700 dark:text-teal-300" href="/register">
              Registrate
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
