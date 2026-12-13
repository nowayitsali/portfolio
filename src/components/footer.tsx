import { profile, socials } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          © {year} {profile.name}. Built with Next.js, Tailwind &amp; shadcn/ui.
        </p>
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="-m-1.5 p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <s.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
