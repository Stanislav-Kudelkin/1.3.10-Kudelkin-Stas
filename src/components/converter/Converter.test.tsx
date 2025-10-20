import { screen, fireEvent, cleanup } from "@testing-library/react";
import App from "../app/App.tsx";
import { expect, it, describe, afterEach } from "vitest";
import { renderWithRedux } from "../../test/utils.tsx";
import { waitFor } from "@testing-library/react";

describe("Converter", function () {
  afterEach(() => {
    cleanup();
  });

  it("should render main text elements", () => {
    renderWithRedux(<App />);
    expect(screen.getByText(/Конвертер валют онлайн/i)).toBeInTheDocument();
    expect(screen.getByText(/У меня есть/i)).toBeInTheDocument();
    expect(screen.getByText(/Хочу приобрести/i)).toBeInTheDocument();
  });

  it("should display the initial value of the input", () => {
    renderWithRedux(<App />);
    expect(screen.getByDisplayValue("100")).toBeInTheDocument();
  });

  it("should have an editable initial input", () => {
    renderWithRedux(<App />);
    const input = screen.getByDisplayValue("100");
    fireEvent.change(input, { target: { value: "3200" } });
    expect(screen.getByDisplayValue("3200")).toBeInTheDocument();
  });

  it("should display the final value of the input", async () => {
    renderWithRedux(<App />);
    expect(screen.getByDisplayValue("0.00")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByDisplayValue("0.00")).not.toBeInTheDocument();
    });
  });

  it("should have two currency button blocks", async () => {
    renderWithRedux(<App />);
    await waitFor(() => {
      expect(screen.queryByDisplayValue("0.00")).not.toBeInTheDocument();
    });
    const switchers = document.querySelectorAll(".switcher");
    expect(switchers).toHaveLength(2);
  });

  it("should have active currencies by default", async () => {
    renderWithRedux(<App />);
    const firstConverter = screen.getByText("У меня есть").closest(".converter");
    const activeButtonFirst = firstConverter?.querySelector(".switcher__item.active");
    expect(activeButtonFirst).toHaveTextContent("RUR");
    const secondConverter = screen.getByText("Хочу приобрести").closest(".converter");
    const activeButtonSecond = secondConverter?.querySelector(".switcher__item.active");
    expect(activeButtonSecond).toHaveTextContent("USD");
  });

  it("should change currency on button click", () => {
    renderWithRedux(<App />);
    const inactiveButton = document.querySelector(".switcher__item:not(.active)");
    fireEvent.click(inactiveButton!);
    expect(inactiveButton).toHaveClass("active");
  });
});
