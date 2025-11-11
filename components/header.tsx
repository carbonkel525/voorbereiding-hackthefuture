import Link from "next/link";
import { Suspense } from "react";

import { AuthButton } from "@/components/auth-button";
import { ThemeSwitcher } from "@/components/theme-switcher";

export async function Header() {
  return (
    <header className="border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight transition hover:text-foreground sm:text-lg"
        >
          Hack the Future
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground sm:flex">
          <Link className="transition hover:text-foreground" href="/">
            Home
          </Link>
          <Link className="transition hover:text-foreground" href="/dashboard">
            Dashboard
          </Link>
          <Link
            className="transition hover:text-foreground"
            href="/auth/sign-up"
          >
            Create account
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Suspense
            fallback={
              <div className="text-sm font-medium text-muted-foreground">
                Loading…
              </div>
            }
          >
            <AuthButton />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
