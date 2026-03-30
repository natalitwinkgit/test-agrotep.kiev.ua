import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { THEME_STORAGE_KEY } from "../shared/config/storage";

function getFleetPlates(container) {
  return [...container.querySelectorAll(".fleet-row__plate")].map((element) => element.textContent.trim());
}

function getDocumentTitles(container) {
  return [...container.querySelectorAll(".document-card h3")].map((element) => element.textContent.trim());
}

describe("App integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = "";
    document.documentElement.dataset.theme = "dark";
  });

  it("opens vehicle detail page from fleet table", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole("button", { name: "Переглянути AA 34 BB" }));

    expect(await screen.findByRole("heading", { name: /volvo fh 16/i })).toBeInTheDocument();
    expect(window.location.hash).toBe("#vehicle/fh16-black/overview");
  });

  it("toggles theme and persists it to localStorage", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole("button", { name: /увімкнути світлу тему/i }));

    await waitFor(() => expect(document.documentElement.dataset.theme).toBe("light"));
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(screen.getByRole("button", { name: /увімкнути темну тему/i })).toBeInTheDocument();
  });

  it("sorts fleet table by year in both directions", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const tableHead = container.querySelector(".fleet-table__head");
    const yearSortButton = within(tableHead).getByRole("button", { name: /рік випуску/i });

    await user.click(yearSortButton);
    expect(getFleetPlates(container)[0]).toBe("CE 11 NV");

    await user.click(yearSortButton);
    expect(getFleetPlates(container)[0]).toBe("KA 41 XR");
  });

  it("sorts documents inside vehicle card through document sort modal", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole("button", { name: "Переглянути AA 34 BB" }));
    await user.click(screen.getByRole("tab", { name: "Документи" }));
    await user.click(screen.getByRole("button", { name: "Сортувати" }));
    await user.click(screen.getByRole("button", { name: "Назва" }));
    await user.click(screen.getByRole("button", { name: "Застосувати" }));

    expect(getDocumentTitles(container)).toEqual([
      "ADR Certificate",
      "L-Paket",
      "Polisa Ubezpieczeniowa",
    ]);
  });

  it("opens account modal from sidebar footer", async () => {
    const user = userEvent.setup();

    render(<App />);

    const sidebarFooter = document.querySelector(".sidebar-footer");
    const accountButton = within(sidebarFooter).getByRole("button", { name: /акаунт/i });

    await user.click(accountButton);

    const dialog = screen.getByRole("dialog", { name: "Акаунт користувача" });

    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText("Менеджер автопарку")).toBeInTheDocument();
  });
});
