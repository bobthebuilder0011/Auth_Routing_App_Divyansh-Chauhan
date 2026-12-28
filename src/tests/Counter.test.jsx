import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Counter from "../components/Counter";

describe("Counter Component", () => {
  it("renders initial count", () => {
    render(<Counter initial={0} />);
    expect(screen.getByTestId("counter-value")).toHaveTextContent("Count: 0");
  });

  it("increments and decrements within bounds", () => {
    render(<Counter initial={0} min={0} max={2} />);
    const inc = screen.getByRole("button", { name: /increment/i });
    const dec = screen.getByRole("button", { name: /decrement/i });

    expect(dec).toBeDisabled();
    fireEvent.click(inc);
    expect(screen.getByTestId("counter-value")).toHaveTextContent("Count: 1");
    fireEvent.click(inc);
    expect(screen.getByTestId("counter-value")).toHaveTextContent("Count: 2");
    expect(inc).toBeDisabled();
    fireEvent.click(dec);
    expect(screen.getByTestId("counter-value")).toHaveTextContent("Count: 1");
  });
});
