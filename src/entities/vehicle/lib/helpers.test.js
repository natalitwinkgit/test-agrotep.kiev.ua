import { describe, expect, it } from "vitest";
import {
  compareDocumentValues,
  compareValues,
  createVehicleFromDraft,
  reorderItems,
} from "./helpers";

describe("vehicle helpers", () => {
  it("sorts vehicle rows by numeric year", () => {
    const left = { year: 2019 };
    const right = { year: 2023 };

    expect(compareValues(left, right, "year")).toBeLessThan(0);
    expect(compareValues(right, left, "year")).toBeGreaterThan(0);
  });

  it("sorts vehicle rows by text fields with locale support", () => {
    const left = { brand: "DAF" };
    const right = { brand: "Volvo" };

    expect(compareValues(left, right, "brand")).toBeLessThan(0);
  });

  it("sorts documents by expiration date and status priority", () => {
    const warningDoc = { expiresAt: "20.04.2026", status: "warning", title: "B" };
    const activeDoc = { expiresAt: "11.01.2027", status: "active", title: "A" };
    const expiredDoc = { expiresAt: "13.04.2026", status: "expired", title: "C" };

    expect(compareDocumentValues(expiredDoc, warningDoc, "expiresAt")).toBeLessThan(0);
    expect(compareDocumentValues(warningDoc, activeDoc, "status")).toBeLessThan(0);
  });

  it("reorders gallery items by dragged and target ids", () => {
    const items = [{ id: "a" }, { id: "b" }, { id: "c" }];

    expect(reorderItems(items, "c", "a").map((item) => item.id)).toEqual(["c", "a", "b"]);
  });

  it("creates a complete vehicle record from form draft", () => {
    const created = createVehicleFromDraft({
      number: "AB 12 CD",
      brand: "Volvo",
      model: "FH",
      year: 2024,
      color: "Графітовий",
      status: "Активний",
    });

    expect(created.number).toBe("AB 12 CD");
    expect(created.documents).toHaveLength(1);
    expect(created.gallery).toHaveLength(1);
    expect(created.fuelCards).toHaveLength(1);
    expect(created.notes[0]).toContain("новий транспортний засіб");
  });
});
