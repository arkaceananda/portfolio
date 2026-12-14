import { LockKeyhole } from "lucide-react";

export default function GithubCard() {
  return (
    <a
      href="https://github.com/arkaceananda"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Lihat seluruh proyek di GitHub"
      className="group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-silver/25 via-transparent to-silver/10 blur-xl"
      />
      <div className="relative flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-silver/30 bg-background/70">
          <LockKeyhole size={24} className="text-silver" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl leading-[1.15] tracking-[-0.02em]">
          Selengkapnya di github
        </h3>
        <span className="font-mono text-xs text-silver underline decoration-silver/40 underline-offset-4 transition-colors group-hover:text-foreground">
          github.com/arkaceananda
        </span>
      </div>
    </a>
  );
}
