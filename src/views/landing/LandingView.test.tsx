import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { LandingView } from "./LandingView";
import type { LandingContent } from "@/use-cases/landing/get-landing-content.use-case";
import type { FeedItem } from "@/use-cases/feed/get-feed.use-case";
import type { User } from "@/models/user.model";

function user(id: string, name: string, handle: string): User {
  return { id, name, handle, avatar: { hue: 142, initial: name[0] } };
}

function feedItem(id: string, title: string, going: string[]): FeedItem {
  return {
    event: {
      id,
      title,
      host: user("u2", "Ines Castro", "@ines"),
      cohosts: [],
      date: new Date("2026-09-01T19:30:00").toISOString(),
      location: { name: "Ines's place" },
      cover: { kind: "gradient", hues: [142, 80, 40] },
      visibility: "private",
      price: 0,
      capacity: 40,
      going,
      maybe: [],
      declined: [],
      tags: [],
      comments: [],
    },
    goingFriends: [user("u1", "Theo Park", "@theo")],
  } as unknown as FeedItem;
}

const content: LandingContent = {
  marquee: [feedItem("e1", "Saturn Returns", ["u1", "u3"]), feedItem("e2", "Slow Sunday", ["u5"])],
  voices: [
    user("u2", "Ines Castro", "@ines"),
    user("u5", "Lila Bennet", "@lilab"),
    user("u7", "Aria Holm", "@aria"),
  ],
};

describe("LandingView", () => {
  it("renders the hero headline and live-event badge", () => {
    render(<LandingView content={content} liveCount={2300} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Good things,\s*gathered\./);
    expect(screen.getByText(/2,300\+ events happening this week/)).toBeInTheDocument();
  });

  it("points both hero CTAs into the onboarding funnel", () => {
    render(<LandingView content={content} />);
    expect(screen.getByRole("link", { name: "Get started free" })).toHaveAttribute(
      "href",
      "/welcome",
    );
    expect(screen.getAllByRole("link", { name: "I have an invite" })[0]).toHaveAttribute(
      "href",
      "/welcome?invite=e1",
    );
  });

  it("renders nav links, including sign-up into onboarding", () => {
    render(<LandingView content={content} />);
    const nav = screen.getByRole("navigation", { name: "Landing" });
    expect(within(nav).getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/welcome");
    expect(within(nav).getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/welcome");
    expect(within(nav).getByRole("link", { name: "Explore" })).toHaveAttribute("href", "#explore");
  });

  it("renders each marquee event twice so the loop is seamless", () => {
    render(<LandingView content={content} />);
    expect(screen.getAllByText("Saturn Returns")).toHaveLength(2);
    expect(screen.getAllByText("Slow Sunday")).toHaveLength(2);
  });

  it("renders a testimonial per quoted host", () => {
    render(<LandingView content={content} />);
    expect(screen.getByText("Hosts are talking.")).toBeInTheDocument();
    expect(screen.getByText("Ines Castro")).toBeInTheDocument();
    expect(screen.getByText("@lilab")).toBeInTheDocument();
    expect(screen.getByText(/stopped using a spreadsheet/i)).toBeInTheDocument();
  });

  it("renders the collage and final CTA sections", () => {
    render(<LandingView content={content} />);
    expect(screen.getByText("Made for showing up.")).toBeInTheDocument();
    expect(screen.getByText("Your next favorite night starts here.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign up free" })).toHaveAttribute("href", "/welcome");
  });

  it("drops testimonials that have no matching user record", () => {
    render(<LandingView content={{ ...content, voices: [content.voices[0]] }} />);
    expect(screen.getByText("Ines Castro")).toBeInTheDocument();
    expect(screen.queryByText(/Sold out my first ticketed show/i)).not.toBeInTheDocument();
  });
});
