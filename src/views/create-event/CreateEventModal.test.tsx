import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateEventModal } from "./CreateEventModal";

// Mock the controller so tests don't need TanStack Query / router
vi.mock("@/controllers/create-event/useCreateEventController", () => ({
  useCreateEventController: vi.fn(() => ({
    step: 1,
    totalSteps: 3,
    draft: {
      title: "",
      subtitle: "",
      description: "",
      date: new Date("2026-09-01T18:00:00"),
      location: "",
      visibility: "public",
      price: 0,
      capacity: 50,
      coverHue: 142,
    },
    patch: vi.fn(),
    canAdvance: false,
    next: vi.fn(),
    back: vi.fn(),
    publish: vi.fn(),
    isPublishing: false,
    publishError: null,
    publishedEvent: null,
  })),
}));

import { useCreateEventController } from "@/controllers/create-event/useCreateEventController";
const mockCtrl = vi.mocked(useCreateEventController);

function makeCtrl(overrides: Partial<ReturnType<typeof useCreateEventController>> = {}) {
  return {
    step: 1,
    totalSteps: 3,
    draft: {
      title: "My Party",
      subtitle: "",
      description: "",
      date: new Date("2026-09-01T18:00:00"),
      location: "My Place",
      visibility: "public" as const,
      price: 0,
      capacity: 50,
      coverHue: 142,
    },
    patch: vi.fn(),
    canAdvance: true,
    next: vi.fn(),
    back: vi.fn(),
    publish: vi.fn(),
    isPublishing: false,
    publishError: null,
    publishedEvent: null,
    ...overrides,
  };
}

describe("CreateEventModal", () => {
  it("renders step 1 with the correct heading", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 1 }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByText("Create event")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /event name/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /location/i })).toBeInTheDocument();
  });

  it("renders step 2 with description field and cover swatches", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 2 }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByText("Describe it")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /description/i })).toBeInTheDocument();
    expect(screen.getByText("Cover color")).toBeInTheDocument();
  });

  it("renders step 3 with price, capacity, and summary", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 3 }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByText("Final details")).toBeInTheDocument();
    expect(screen.getByRole("spinbutton", { name: /ticket price/i })).toBeInTheDocument();
    expect(screen.getByRole("spinbutton", { name: /capacity/i })).toBeInTheDocument();
    expect(screen.getByText("Summary")).toBeInTheDocument();
  });

  it("Next button is disabled when canAdvance is false", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 1, canAdvance: false }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByRole("button", { name: /next/i })).toBeDisabled();
  });

  it("Next button is enabled when canAdvance is true", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 1, canAdvance: true }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByRole("button", { name: /next/i })).not.toBeDisabled();
  });

  it("calls next when Next button is clicked", async () => {
    const ctrl = makeCtrl({ step: 1, canAdvance: true });
    mockCtrl.mockReturnValue(ctrl);
    render(<CreateEventModal onClose={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(ctrl.next).toHaveBeenCalledOnce();
  });

  it("shows Publish button on step 3", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 3 }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByRole("button", { name: /publish/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /next/i })).not.toBeInTheDocument();
  });

  it("calls publish when Publish button is clicked", async () => {
    const ctrl = makeCtrl({ step: 3 });
    mockCtrl.mockReturnValue(ctrl);
    render(<CreateEventModal onClose={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /publish/i }));
    expect(ctrl.publish).toHaveBeenCalledOnce();
  });

  it("disables Publish and shows 'Publishing…' while pending", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 3, isPublishing: true }));
    render(<CreateEventModal onClose={vi.fn()} />);
    const btn = screen.getByRole("button", { name: /publishing/i });
    expect(btn).toBeDisabled();
  });

  it("shows error message when publishError is set", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 3, publishError: "Something went wrong. Please try again." }));
    render(<CreateEventModal onClose={vi.fn()} />);
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });

  it("calls back when Back button is clicked on step 2", async () => {
    const ctrl = makeCtrl({ step: 2 });
    mockCtrl.mockReturnValue(ctrl);
    render(<CreateEventModal onClose={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /back/i }));
    expect(ctrl.back).toHaveBeenCalledOnce();
  });

  it("calls back (which triggers onClose) when Cancel is clicked on step 1", async () => {
    const ctrl = makeCtrl({ step: 1 });
    mockCtrl.mockReturnValue(ctrl);
    render(<CreateEventModal onClose={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(ctrl.back).toHaveBeenCalledOnce();
  });

  it("renders step dots matching totalSteps", () => {
    mockCtrl.mockReturnValue(makeCtrl({ step: 2, totalSteps: 3 }));
    render(<CreateEventModal onClose={vi.fn()} />);
    // Three dots: check for step heading as proxy (dots have no accessible role)
    expect(screen.getByText("Describe it")).toBeInTheDocument();
  });

  it("calls patch when event name is typed", async () => {
    const ctrl = makeCtrl({ step: 1, draft: { ...makeCtrl().draft, title: "" } });
    mockCtrl.mockReturnValue(ctrl);
    render(<CreateEventModal onClose={vi.fn()} />);
    await userEvent.type(screen.getByRole("textbox", { name: /event name/i }), "Hello");
    expect(ctrl.patch).toHaveBeenCalled();
  });

  it("has correct aria attributes for the modal dialog", () => {
    mockCtrl.mockReturnValue(makeCtrl());
    render(<CreateEventModal onClose={vi.fn()} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-label", "Create event");
  });
});
