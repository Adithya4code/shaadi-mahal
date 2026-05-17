import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "60px var(--sec-x)",
        background: "var(--bg-body)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(96px,18vw,180px)",
          fontWeight: 300,
          lineHeight: 1,
          color: "var(--border)",
          marginBottom: "-20px",
          userSelect: "none",
        }}
      >
        404
      </div>
      <div
        className="ornament"
        style={{ justifyContent: "center", marginBottom: "16px" }}
      >
        Page Not Found
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(28px,4vw,48px)",
          fontWeight: 300,
          marginBottom: "16px",
        }}
      >
        This page doesn't exist —<br />
        <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
          but your perfect wedding does.
        </em>
      </h1>
      <p
        style={{
          fontSize: "var(--text-small)",
          color: "var(--text-dim)",
          maxWidth: "400px",
          lineHeight: 1.8,
          marginBottom: "36px",
        }}
      >
        The page you're looking for has moved or never existed. Let's get you
        back on track.
      </p>
      <div
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
        <Link href="/contact" className="btn-ghost">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
