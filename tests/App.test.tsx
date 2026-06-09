import { render, screen } from "@testing-library/react";
import { App } from "../src/App";

describe("App", () => {
  it("renders the template name and core commands", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "modern-cloudflare-template",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("pnpm run ci")).toBeInTheDocument();
  });
});
