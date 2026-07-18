import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders the generated initial when there is no photo", () => {
    render(<Avatar user={{ avatar: { hue: 142, initial: "M" } }} />);
    expect(screen.getByText("M")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders the uploaded photo when present", () => {
    const photo = "data:image/png;base64,AAAA";
    render(<Avatar user={{ avatar: { hue: 142, initial: "M", photo } }} size={76} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", photo);
    expect(img).toHaveStyle({ width: "76px", height: "76px" });
    // Generated initial is not rendered once a photo takes over.
    expect(screen.queryByText("M")).not.toBeInTheDocument();
  });

  it("renders nothing for a null user", () => {
    const { container } = render(<Avatar user={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});
