import { describe, expect, it } from "vitest";
import { postComment } from "./post-comment.use-case";
import { getEventById } from "@/services/events.service";

describe("postComment", () => {
  it("appends a comment authored by the current viewer", async () => {
    const comment = await postComment("e4", "excited for this one");
    expect(comment.text).toBe("excited for this one");
    expect(comment.user.id).toBe("me");

    const event = await getEventById("e4");
    expect(event!.comments.some((c) => c.id === comment.id)).toBe(true);
  });

  it("flags the comment as a host comment when the viewer is hosting", async () => {
    // e5 (Garage Sale: Books) is hosted by the viewer.
    const comment = await postComment("e5", "tea's on!");
    expect(comment.host).toBe(true);
  });

  it("rejects empty or whitespace-only text", async () => {
    await expect(postComment("e4", "   ")).rejects.toThrow();
  });
});
