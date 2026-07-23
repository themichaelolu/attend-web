import type { Metadata } from "next";
import { getLandingContent } from "@/use-cases/landing/get-landing-content.use-case";
import { LandingView } from "@/views/landing/LandingView";

export const metadata: Metadata = {
  title: "Attend — Good things, gathered.",
  description:
    "Invites, RSVPs, tickets, and the whole guest list — for the people you actually want there.",
};

// Marketing page: rendered on the server so it ships as static-ish HTML.
export default async function LandingPage() {
  const content = await getLandingContent();
  return <LandingView content={content} />;
}
