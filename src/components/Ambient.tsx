/** Decorative background: faint grid plus two slow colour blooms. */
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden>
      <div
        className="bloom animate-float"
        style={{
          insetInlineStart: "-8rem",
          top: "-6rem",
          width: "34rem",
          height: "34rem",
          background:
            "radial-gradient(circle, rgb(var(--glow) / 0.55), transparent 65%)",
        }}
      />
      <div
        className="bloom animate-float"
        style={{
          insetInlineEnd: "-10rem",
          top: "28rem",
          width: "30rem",
          height: "30rem",
          animationDelay: "-3.5s",
          background:
            "radial-gradient(circle, rgb(52 213 240 / 0.4), transparent 65%)",
        }}
      />
    </div>
  );
}
