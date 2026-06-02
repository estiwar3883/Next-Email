import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LogoutButton from "./logout-button";
import { WithIcons } from "@/components/switch";
import { TOKEN_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { Card, CardContent, Chip } from "@heroui/react";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE_NAME)?.value;
  const user = token ? verifyAuthToken(token) : null;

  if (!user) {
    redirect("/login");
  }

  await connectDB();

  const dbUser = await User.findById(user.userId);

  if (!dbUser) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 dark:bg-slate-950">
      <section className="mx-auto max-w-4xl">
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Chip color="success" variant="soft">Dashboard</Chip>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
              Hola, {dbUser.name}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <WithIcons />
            <LogoutButton />
          </div>
        </header>

        <div className="grid gap-4 py-8 md:grid-cols-3">
          <Card className="border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            <CardContent className="p-5">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Usuario</p>
              <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
                {dbUser.name}
              </p>
            </CardContent>
          </Card>
          <Card className="border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white md:col-span-2">
            <CardContent className="p-5">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Email</p>
              <p className="mt-2 break-words text-lg font-semibold text-slate-950 dark:text-white">
                {dbUser.email}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
              Inicio de la app
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              listo ya estas dentro de la pagina web ahora mismos deberias de tener
              un email con las bienvenida .
            </p>
            <div className="mt-5 grid gap-3 text-sm text-slate-700 dark:text-slate-200 sm:grid-cols-2">
              <code className="rounded-md bg-slate-100 px-3 py-2 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                llegaste
              </code>
              <code className="rounded-md bg-slate-100 px-3 py-2 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                lo lograste
              </code>
              <code className="rounded-md bg-slate-100 px-3 py-2 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                melooo
              </code>
              <code className="rounded-md bg-slate-100 px-3 py-2 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                es solo una demostracion
              </code>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
