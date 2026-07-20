import type { User } from "@/models/user.model";
import type { Event } from "@/models/event.model";
import type { Comment } from "@/models/comment.model";
import type { Notification } from "@/models/notification.model";
import { CURRENT_USER_ID } from "@/models/user.model";

// Anchor once per process so the demo's relative dates ("in 3 days", "2h
// ago") stay internally consistent for the life of the dev/prod server,
// instead of drifting on every request.
const NOW = new Date();

function atDaysFromNow(days: number, hour: number, minute = 0): Date {
  const d = new Date(NOW);
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d;
}

function hoursAgo(n: number): Date {
  return new Date(NOW.getTime() - n * 3_600_000);
}

function daysAgo(n: number): Date {
  return new Date(NOW.getTime() - n * 86_400_000);
}

export const ME: User = {
  id: CURRENT_USER_ID,
  name: "Maya Reyes",
  handle: "@mayareyes",
  bio: "Building things, throwing things.",
  avatar: { hue: 142, initial: "M" },
  stats: { attending: 7, hosted: 12, friends: 84 },
};

export const FRIENDS: User[] = [
  { id: "u1", name: "Theo Park", handle: "@theo", avatar: { hue: 28, initial: "T" } },
  { id: "u2", name: "Ines Castro", handle: "@ines", avatar: { hue: 320, initial: "I" } },
  { id: "u3", name: "Jordan Wei", handle: "@jw", avatar: { hue: 200, initial: "J" } },
  { id: "u4", name: "Sami Okafor", handle: "@sami", avatar: { hue: 60, initial: "S" } },
  { id: "u5", name: "Lila Bennet", handle: "@lilab", avatar: { hue: 280, initial: "L" } },
  { id: "u6", name: "Ravi Mehra", handle: "@ravi", avatar: { hue: 12, initial: "R" } },
  { id: "u7", name: "Aria Holm", handle: "@aria", avatar: { hue: 175, initial: "A" } },
  { id: "u8", name: "Marc Cole", handle: "@marc", avatar: { hue: 240, initial: "M" } },
  { id: "u9", name: "Nora Quinn", handle: "@nora", avatar: { hue: 95, initial: "N" } },
  { id: "u10", name: "Dev Patel", handle: "@dev", avatar: { hue: 340, initial: "D" } },
];

// Usernames the onboarding flow reports as already claimed, so the availability
// check has something to reject. Lowercase, no leading "@".
export const TAKEN_USERNAMES = ["maya", "admin", "attend", "theo"];

// Interests the viewer picks during onboarding, used later to tune Discover.
// Module-level so the choice survives navigation within a client session.
export const USER_INTERESTS = new Set<string>();

export const USERS: User[] = [ME, ...FRIENDS];

export function findUser(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

export function findEvent(id: string): Event | undefined {
  return EVENTS.find((e) => e.id === id);
}

function comment(id: string, userIdx: number, text: string, hrsAgo: number, host = false): Comment {
  return { id, user: FRIENDS[userIdx], text, createdAt: hoursAgo(hrsAgo).toISOString(), host };
}

export const EVENTS: Event[] = [
  {
    id: "e1",
    title: "Saturn Returns",
    subtitle: "a backyard birthday",
    host: FRIENDS[1],
    cohosts: [FRIENDS[4]],
    date: atDaysFromNow(5, 19, 30).toISOString(),
    location: { name: "Ines's place", address: "221 Folsom St, SF", private: true },
    cover: { kind: "gradient", hues: [142, 80, 40] },
    visibility: "private",
    price: 0,
    capacity: 40,
    going: ["u1", "u3", "u4", "u6", "u7", "u9", "me"],
    maybe: ["u8"],
    declined: [],
    tags: ["birthday", "backyard", "late-night"],
    description:
      "Turning 29 with my favorite humans. Bring a song for the queue + something for the grill if you can. Pool will be heated.",
    comments: [
      comment("c1", 0, "i'm bringing the speaker situation", 48),
      comment("c2", 6, "is there parking??", 24),
      comment("c3", 1, "@aria yes — street parking after 6pm", 20, true),
    ],
    dress: "whatever feels like summer",
  },
  {
    id: "e2",
    title: "Slow Sunday",
    subtitle: "natural wine tasting · vol. 04",
    host: FRIENDS[3],
    cohosts: [],
    date: atDaysFromNow(7, 15, 0).toISOString(),
    location: { name: "Otto Vineyards", address: "Sonoma, CA" },
    cover: { kind: "gradient", hues: [60, 95, 142] },
    visibility: "public",
    price: 38,
    capacity: 60,
    sold: 41,
    going: ["u2", "u3", "u5", "u7", "u8", "u10"],
    maybe: ["u1"],
    declined: [],
    tags: ["wine", "sonoma", "afternoon"],
    description:
      "Six pours, a long table, the late-afternoon kind of sun. Light snacks included; the rest is on you.",
    comments: [comment("c4", 2, "do you have a vegetarian menu?", 72)],
    tiers: [
      { id: "t1", name: "General", price: 38, left: 19, total: 50 },
      { id: "t2", name: "Friends of Otto", price: 28, left: 4, total: 10, restricted: true },
    ],
  },
  {
    id: "e3",
    title: "Sketchbook Club",
    subtitle: "monthly meetup · figure drawing",
    host: FRIENDS[6],
    cohosts: [FRIENDS[2]],
    date: atDaysFromNow(3, 18, 0).toISOString(),
    location: { name: "Pier 36 Studio", address: "299 South St" },
    cover: { kind: "stripes", hue: 28 },
    visibility: "unlisted",
    price: 12,
    capacity: 24,
    sold: 18,
    going: ["u3", "u5", "u7", "u8"],
    maybe: ["me", "u1"],
    declined: ["u4"],
    tags: ["drawing", "creative", "weeknight"],
    description:
      "Bring your own materials. We pay the model collectively. No experience needed, no phones at the easel.",
    comments: [],
  },
  {
    id: "e4",
    title: "Friday Run Club",
    subtitle: "5k easy + coffee after",
    host: FRIENDS[5],
    cohosts: [],
    date: atDaysFromNow(5, 7, 0).toISOString(),
    location: { name: "Dolores Park, north entrance" },
    cover: { kind: "gradient", hues: [180, 142, 95] },
    visibility: "public",
    price: 0,
    capacity: 200,
    going: ["u1", "u2", "u4", "u8", "u9"],
    maybe: [],
    declined: [],
    tags: ["running", "morning", "recurring"],
    description:
      "5k loop at conversation pace. Stay for coffee at Reveille after. Newcomers always welcome.",
    comments: [],
  },
  {
    id: "e5",
    title: "Garage Sale: Books",
    subtitle: "thinning the shelves",
    host: ME,
    cohosts: [],
    date: atDaysFromNow(14, 11, 0).toISOString(),
    location: { name: "My garage", address: "14 Linden Way" },
    cover: { kind: "stripes", hue: 142 },
    visibility: "unlisted",
    price: 0,
    capacity: 50,
    going: ["u2", "u5"],
    maybe: ["u7"],
    declined: [],
    tags: ["books", "morning"],
    description: "~200 books, mostly fiction. Pay what feels fair. Tea on the porch.",
    comments: [],
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    kind: "rsvp",
    user: FRIENDS[0],
    eventId: "e5",
    text: "said maybe to Garage Sale: Books",
    createdAt: hoursAgo(2).toISOString(),
  },
  {
    id: "n2",
    kind: "comment",
    user: FRIENDS[6],
    eventId: "e1",
    text: "commented on Saturn Returns",
    createdAt: hoursAgo(4).toISOString(),
  },
  {
    id: "n3",
    kind: "reminder",
    eventId: "e3",
    text: "Sketchbook Club is in 2 days — confirm your RSVP?",
    createdAt: hoursAgo(6).toISOString(),
  },
  {
    id: "n4",
    kind: "rsvp",
    user: FRIENDS[3],
    eventId: "e5",
    text: "is going to Garage Sale: Books",
    createdAt: daysAgo(1).toISOString(),
  },
  {
    id: "n5",
    kind: "payment",
    eventId: "e2",
    text: "Payout of $1,558 sent to your bank",
    createdAt: daysAgo(3).toISOString(),
  },
];
