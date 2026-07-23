import type { CSSProperties } from "react";
import type { LandingContent } from "@/use-cases/landing/get-landing-content.use-case";
import { LandingNav } from "./components/LandingNav";
import { LandingHero } from "./components/LandingHero";
import { EventMarquee } from "./components/EventMarquee";
import { PhotoCollage } from "./components/PhotoCollage";
import { Testimonials } from "./components/Testimonials";
import { FinalCTA } from "./components/FinalCTA";
import { LandingFooter } from "./components/LandingFooter";

/**
 * The landing page runs its own marketing brand — warm cream, coral primary and
 * Bricolage Grotesque — scoped to this subtree so the in-app design system is
 * untouched. Mirrors how the source design sets local CSS vars on its wrapper.
 */
const brand = {
  "--bg": "#FFF8EC",
  "--surface": "#FFFFFF",
  "--surface-2": "#F7EEDD",
  "--ink": "#17100C",
  "--ink-70": "rgba(23,16,12,0.68)",
  "--ink-50": "rgba(23,16,12,0.5)",
  "--ink-30": "rgba(23,16,12,0.3)",
  "--ink-08": "rgba(23,16,12,0.08)",
  // Brand accent matches the in-app primary (sage). Sage is light, so text on
  // it must be the deep-green ink the app pairs it with — white would be ~1.7:1.
  "--primary": "#a8d5a2",
  "--primary-ink": "#1d3b22",
  "--on-primary": "#1d3b22",
  "--font-display": "var(--font-bricolage), 'Arial Black', sans-serif",
  background: "#FFF8EC",
  width: "100%",
  minHeight: "100%",
} as CSSProperties;

export interface LandingViewProps {
  content: LandingContent;
  /** Headline stat in the hero badge. */
  liveCount?: number;
}

export function LandingView({ content, liveCount = 2300 }: LandingViewProps) {
  return (
    <div style={brand}>
      <LandingNav />
      <LandingHero liveCount={liveCount} />
      <EventMarquee items={content.marquee} />
      <PhotoCollage />
      <Testimonials voices={content.voices} />
      <FinalCTA />
      <LandingFooter />
    </div>
  );
}
