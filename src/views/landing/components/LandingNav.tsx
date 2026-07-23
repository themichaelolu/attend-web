"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const linkStyle = {
  fontFamily: "var(--font-ui)",
  fontSize: 15,
  fontWeight: 600,
  color: "var(--ink-70)",
  textDecoration: "none",
} as const;

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 5vw",
        background: scrolled ? "rgba(255,248,236,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(23,16,12,0.08)" : "transparent"}`,
        transition: "background 200ms ease, border-color 200ms ease, backdrop-filter 200ms ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 11,
            background: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--on-primary)",
            fontFamily: "var(--font-display)",
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          a
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontWeight: 800,
            color: "var(--ink)",
            letterSpacing: -0.5,
          }}
        >
          attend
        </div>
      </div>

      <nav
        aria-label="Landing"
        className="nav-links"
        style={{ display: "flex", alignItems: "center", gap: 28 }}
      >
        <a href="#explore" style={linkStyle}>
          Explore
        </a>
        <a href="#host" style={linkStyle}>
          Host
        </a>
        <Link href="/welcome" style={linkStyle}>
          Log in
        </Link>
        <Link
          href="/welcome"
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 15,
            fontWeight: 700,
            color: "#fff",
            textDecoration: "none",
            background: "var(--ink)",
            padding: "11px 22px",
            borderRadius: 999,
          }}
        >
          Sign up
        </Link>
      </nav>
    </header>
  );
}
