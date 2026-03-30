import { detailTabs } from "../model/mock-data";

export function getInitialRoute(defaultVehicleId) {
  const cleanHash = window.location.hash.replace(/^#/, "");

  if (!cleanHash || cleanHash === "fleet") {
    return { view: "fleet", vehicleId: defaultVehicleId, tab: "overview" };
  }

  const [view, vehicleId, tab] = cleanHash.split("/");
  const validTab = detailTabs.some((item) => item.id === tab) ? tab : "overview";

  if (view === "vehicle" && vehicleId) {
    return { view: "detail", vehicleId, tab: validTab };
  }

  return { view: "fleet", vehicleId: defaultVehicleId, tab: "overview" };
}

export function buildVehicleHash(vehicleId, tab = "overview") {
  return `#vehicle/${vehicleId}/${tab}`;
}
