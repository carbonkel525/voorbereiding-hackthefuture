export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-foreground">
          Hack the Future
        </p>
        <p>
          © {year} Hack the Future. Crafted with Next.js and Supabase.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://github.com/supabase-community/nextjs-subscription-payments"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="mailto:hello@example.com"
            className="transition hover:text-foreground"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

