import { LockKeyhole } from "lucide-react";

export default function GithubCard() {
  return (
    <a
      href="https://github.com/arkaceananda"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Lihat seluruh proyek di GitHub"
      className="group relative flex aspect-[3/5] min-h-[24rem] flex-col items-center justify-center overflow-hidden rounded-xl border border-silver/20 bg-background p-6 text-center text-foreground shadow-sm"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-silver/10 via-transparent to-silver/5 blur-sm" />
      <div className="relative flex flex-col items-center gap-4">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-silver/30 bg-background/70 group-hover:border-foreground/50">
          <LockKeyhole size={24} className="text-silver" />
        </span>
        <div>
          <p className="font-fraunces text-xl font-semibold">Selengkapnya di GitHub</p>
        </div>
        <span className="font-mono text-xs text-silver underline decoration-silver/40 underline-offset-4 group-hover:decoration-foreground">
          github.com/arkaceananda
        </span>
      </div>
    </a>
  );
}
