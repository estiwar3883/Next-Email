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

export default function RegisterPage() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      setLoading(false);
      setMessage(data.message ?? "Could not register user.");
      return;
    }

    const loginResponse = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    setLoading(false);

    if (!loginResponse.ok) {
      setMessage("Account created. Please login.");
      router.push("/login");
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
                Nueva cuenta
              </p>

              <WithIcons />
            </div>

            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
              Registrate
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Crea tu usuario y recibe un correo de bienvenida.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <TextField isRequired name="name" type="text">
              <Label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Nombre
              </Label>
              <Input
                autoComplete="name"
                className="bg-white text-slate-950 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
                minLength={2}
                placeholder="Tu nombre"
              />
            </TextField>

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
                autoComplete="new-password"
                className="bg-white text-slate-950 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
                minLength={6}
                placeholder="Minimo 6 caracteres"
              />
            </TextField>

            {message ? (
              <Alert status="warning">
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
              {loading ? "Creando..." : "Crear cuenta"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
            Ya tienes cuenta?{" "}
            <Link className="font-semibold text-teal-700 dark:text-teal-300" href="/login">
              Inicia sesion
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
