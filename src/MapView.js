import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

function MapView({ buildings, selectedBuildingId, onSelect }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    });

    mapRef.current = map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      maxZoom: 19,
    }).addTo(map);

    return () => {
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current = [];

    const bounds = [];
    buildings.forEach((building, index) => {
      const selected = building.id === selectedBuildingId;
      const icon = L.divIcon({
        className: 'heritage-marker-root',
        html: `<span class="heritage-marker${selected ? ' heritage-marker--selected' : ''}">${index + 1}</span>`,
        iconSize: [36, 42],
        iconAnchor: [18, 38],
      });
      const marker = L.marker(building.coordinates, { icon }).addTo(map);
      marker.bindPopup(`<strong>${building.name}</strong><br><span>Illustrative sample point</span>`);
      marker.on('click', () => onSelect(building.id));
      markersRef.current.push(marker);
      bounds.push(building.coordinates);
    });

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 14 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 14);
    }
  }, [buildings, onSelect, selectedBuildingId]);

  return (
    <div className="map-canvas" ref={containerRef} data-testid="map-view" aria-label="Map of illustrative sample places" />
  );
}

export default MapView;
