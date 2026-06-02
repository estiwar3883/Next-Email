"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@heroui/react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <Button
      className="text-slate-800 dark:border-slate-700 dark:text-slate-100"
      isDisabled={loading}
      onClick={handleLogout}
      type="button"
      variant="outline"
    >
      {loading ? "Saliendo..." : "Logout"}
    </Button>
  );
}
