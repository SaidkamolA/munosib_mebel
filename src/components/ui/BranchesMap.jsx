import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

/** Fix default marker assets with Vite bundler */
const DefaultIcon = L.icon({
  iconRetinaUrl: iconRetina,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function branchMarkerIcon(id, isSelected) {
  const bg = isSelected ? '#061b0e' : '#5e604d';
  const ring = isSelected ? '0 0 0 3px rgba(255, 222, 165, 0.85)' : '0 2px 8px rgba(24,29,26,0.25)';
  return L.divIcon({
    className: 'munosib-map-marker',
    html: `<div style="width:34px;height:34px;border-radius:50%;background:${bg};color:#f6faf6;border:2px solid #f6faf6;box-shadow:${ring};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;font-family:Manrope,system-ui,sans-serif">${id}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -32],
  });
}

function MapResize() {
  const map = useMap();
  useEffect(() => {
    const t = requestAnimationFrame(() => map.invalidateSize());
    const t2 = setTimeout(() => map.invalidateSize(), 200);
    return () => {
      cancelAnimationFrame(t);
      clearTimeout(t2);
    };
  }, [map]);
  return null;
}

/**
 * Fit all markers once, then fly to selection when user picks another branch.
 */
function MapViewController({ branches, selectedId }) {
  const map = useMap();
  const fittedRef = useRef(false);
  const prevSelectedRef = useRef(selectedId);

  const points = useMemo(
    () => branches.filter((b) => b.lat != null && b.lng != null && !Number.isNaN(b.lat) && !Number.isNaN(b.lng)),
    [branches],
  );

  useEffect(() => {
    if (!points.length || fittedRef.current) return;
    fittedRef.current = true;
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 14);
      return;
    }
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [40, 48], maxZoom: 14 });
  }, [map, points]);

  useEffect(() => {
    if (prevSelectedRef.current === selectedId) return;
    prevSelectedRef.current = selectedId;
    const b = branches.find((x) => x.id === selectedId);
    if (b?.lat != null && b?.lng != null) {
      map.flyTo([b.lat, b.lng], 15, { duration: 0.45 });
    }
  }, [selectedId, map, branches]);

  return null;
}

/**
 * @param {object} props
 * @param {Array<{ id: number, lat: number, lng: number, name: string, address: string }>} props.branches
 * @param {number} props.selectedId
 * @param {(id: number) => void} [props.onBranchSelect]
 * @param {string} props.ariaLabel
 * @param {string} props.popupHint
 */
export function BranchesMap({ branches, selectedId, onBranchSelect, ariaLabel, popupHint }) {
  const points = useMemo(
    () => branches.filter((b) => b.lat != null && b.lng != null && !Number.isNaN(b.lat) && !Number.isNaN(b.lng)),
    [branches],
  );

  const center = useMemo(() => {
    if (!points.length) return [41.31, 69.24];
    const lat = points.reduce((s, p) => s + p.lat, 0) / points.length;
    const lng = points.reduce((s, p) => s + p.lng, 0) / points.length;
    return [lat, lng];
  }, [points]);

  if (!points.length) {
    return (
      <div
        className="flex h-full min-h-[320px] items-center justify-center bg-surface-container-high p-6 text-center text-sm text-outline"
        role="status"
      >
        {popupHint}
      </div>
    );
  }

  return (
    <div className="relative z-0 h-full min-h-[320px] w-full [&_.leaflet-container]:h-full [&_.leaflet-container]:min-h-[320px] [&_.leaflet-container]:w-full [&_.leaflet-container]:bg-surface-container-lowest [&_.leaflet-control-zoom_a]:text-primary">
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom
        className="h-full min-h-[320px] w-full rounded-sm"
        aria-label={ariaLabel}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapResize />
        <MapViewController branches={branches} selectedId={selectedId} />
        {points.map((b) => (
          <Marker
            key={b.id}
            position={[b.lat, b.lng]}
            icon={branchMarkerIcon(b.id, selectedId === b.id)}
            eventHandlers={{
              click: () => {
                onBranchSelect?.(b.id);
                document.getElementById(`branch-select-${b.id}`)?.focus?.();
              },
            }}
          >
            <Popup>
              <div className="font-label text-xs text-primary">
                <strong className="font-headline">{b.name}</strong>
                <p className="mt-1 max-w-[220px] text-on-surface-variant">{b.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
