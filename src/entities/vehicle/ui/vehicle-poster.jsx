import { getVehicleTone } from "../lib/helpers";
import { StatusPill } from "./status-pill";
import { Icon } from "../../../shared/ui/icon";

export function VehiclePoster({ vehicle, compact = false }) {
  const style = {
    "--poster-start": vehicle.palette[0],
    "--poster-end": vehicle.palette[1],
    "--poster-glow": vehicle.palette[2],
  };

  return (
    <div className={`vehicle-poster ${compact ? "vehicle-poster--compact" : ""}`} style={style}>
      <div className="vehicle-poster__ring" />
      <div className="vehicle-poster__topline">
        <span>{vehicle.brand}</span>
        <StatusPill tone={getVehicleTone(vehicle.status)}>{vehicle.status}</StatusPill>
      </div>
      <div className="vehicle-poster__body">
        <div className="vehicle-poster__code">{vehicle.model}</div>
        <div className="vehicle-poster__plate">{vehicle.number}</div>
      </div>
      <div className="vehicle-poster__glyph">
        <Icon name="truck" className="vehicle-poster__truck" />
      </div>
    </div>
  );
}
