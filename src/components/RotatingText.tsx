"use client";

import { useEffect, useState } from "react";

/** Types a phrase out, holds it, deletes it, moves to the next one. */
export default function RotatingText({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[index % phrases.length];

    if (!deleting && text === full) {
      const hold = setTimeout(() => setDeleting(true), 1900);
      return () => clearTimeout(hold);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((value) => (value + 1) % phrases.length);
      return;
    }

    const step = setTimeout(
      () => {
        setText(
          deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1),
        );
      },
      deleting ? 34 : 62,
    );

    return () => clearTimeout(step);
  }, [text, deleting, index, phrases]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span
        aria-hidden
        className="ms-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] bg-accent"
        style={{ animation: "blink 1s steps(2, start) infinite" }}
      />
      <style>{`@keyframes blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: 0 } }`}</style>
    </span>
  );
}
