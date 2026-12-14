import { useEffect, useState } from "react";

import { Terminal } from "@/components/magicui/terminal";

interface HeroTerminalProps {
  bio: string[];
  location: string;
  education: string;
  major: string;
}

function TerminalPrompt({ time }: { time: string }) {
  return (
    <p className="terminal-prompt">
      <span className="t-user">arkaaceananda@fedora</span>{" "}
      <span className="t-dim">in</span> <span className="t-dir">~</span>{" "}
      <span className="t-dim">at</span>{" "}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="mx-1 inline-block align-[-2px]"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      <time aria-hidden="true">{time}</time>
    </p>
  );
}

export default function HeroTerminal({
  bio,
  location,
  education,
  major,
}: HeroTerminalProps) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    // Set once when the page opens; a refresh re-runs this and updates the time.
    setTime(formatter.format(new Date()));
  }, []);

  return (
    <Terminal sequence={false} className="hero-terminal border-silver/20 bg-[#141414]">
      <div
        className="terminal-scroll footer-terminal max-h-80 min-h-56 overflow-y-auto pr-4"
        role="group"
        aria-label="Terminal: whoami & cat about.txt"
      >
        <TerminalPrompt time={time} />
        <p className="terminal-cmd">
          <span className="t-arrow">&gt;</span> <span className="t-whoami">whoami</span>
        </p>
        <p className="terminal-out">Arka Aceananda - Android Developer</p>
        <p className="terminal-out">Kotlin · Jetpack Compose</p>

        <div className="mt-4">
          <TerminalPrompt time={time} />
        </div>
        <p className="terminal-cmd">
          <span className="t-arrow">&gt;</span> <span className="t-whoami">cat</span> about.txt
        </p>
        <div className="mt-2 space-y-3">
          {bio.map((paragraph, index) => (
            <p key={index} className="terminal-out">{paragraph}</p>
          ))}
        </div>
        <p className="terminal-out mt-3">
          location: {location} · education: {education} · major: {major}
        </p>
        <div className="mt-4">
          <TerminalPrompt time={time} />
        </div>
        <p className="terminal-cmd">
          <span className="t-arrow">&gt;</span>{" "}
          <span className="cursor-blink" aria-hidden="true">█</span>
        </p>
      </div>
    </Terminal>
  );
}
