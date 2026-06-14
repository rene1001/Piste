import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Chantier } from '../../types';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';

// Fix Leaflet marker icons
// Using unpkg URLs to avoid issues with local asset bundling in some environments
const markerIcon2x = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const markerIcon = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const markerShadow = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const getMarkerIcon = (status: Chantier['status']) => {
  let color = '#2D6A4F'; // Green
  if (status === 'PROGRAMME') color = '#2563eb'; // Blue
  if (status === 'EN_COURS') color = '#F4A261'; // Orange
  if (status === 'ALERTE') color = '#E63946'; // Red

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });
};

interface MapChantiersProps {
  chantiers: Chantier[];
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
}

function FlyToLocation({ center }: { center: [number, number] }) {
  const map = useMap();
  map.flyTo(center, 13);
  return null;
}

export default function MapChantiers({ chantiers, center = [12.37, -1.53], zoom = 7, interactive = true }: MapChantiersProps) {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-inner border border-slate-200">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={interactive}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {chantiers.map((chantier) => (
          <Marker 
            key={chantier.id} 
            position={[chantier.location.lat, chantier.location.lng]}
            icon={getMarkerIcon(chantier.status)}
            eventHandlers={{
              click: () => {
                if (interactive) navigate(`/public/chantiers/${chantier.id}`);
              }
            }}
          >
            <Popup className="rounded-xl overflow-hidden">
              <div className="p-1">
                <h3 className="font-bold text-slate-800 text-sm">{chantier.title}</h3>
                <p className="text-xs text-slate-500 mb-2">{chantier.location.region}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    chantier.status === 'ACHEVE' ? 'bg-green-100 text-green-700' :
                    chantier.status === 'EN_COURS' ? 'bg-orange-100 text-orange-700' :
                    chantier.status === 'ALERTE' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {chantier.status}
                  </span>
                  <span className="text-xs font-bold">{chantier.progress}%</span>
                </div>
              </div>
            </Popup>
            <Circle 
              center={[chantier.location.lat, chantier.location.lng]} 
              radius={200}
              pathOptions={{ color: 'rgba(45, 106, 79, 0.2)', fillColor: 'rgba(45, 106, 79, 0.1)', fill: true }}
            />
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
