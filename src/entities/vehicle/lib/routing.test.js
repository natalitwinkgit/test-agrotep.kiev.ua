import { describe, expect, it } from "vitest";
import { buildVehicleHash, getInitialRoute } from "./routing";

describe("routing helpers", () => {
  it("returns fleet route when hash is empty", () => {
    window.location.hash = "";

    expect(getInitialRoute("vehicle-1")).toEqual({
      view: "fleet",
      vehicleId: "vehicle-1",
      tab: "overview",
    });
  });

  it("parses vehicle route with valid tab from hash", () => {
    window.location.hash = "#vehicle/fh16-black/documents";

    expect(getInitialRoute("vehicle-1")).toEqual({
      view: "detail",
      vehicleId: "fh16-black",
      tab: "documents",
    });
  });

  it("falls back to overview for unknown tab", () => {
    window.location.hash = "#vehicle/fh16-black/unknown";

    expect(getInitialRoute("vehicle-1")).toEqual({
      view: "detail",
      vehicleId: "fh16-black",
      tab: "overview",
    });
  });

  it("builds hash for detail route", () => {
    expect(buildVehicleHash("fh16-black", "gallery")).toBe("#vehicle/fh16-black/gallery");
  });
});
