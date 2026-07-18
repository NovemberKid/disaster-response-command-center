import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function LiveMapPanel() {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{
        height: "100%",
        width: "100%",
        borderRadius: "14px",
      }}
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
}

export default LiveMapPanel;