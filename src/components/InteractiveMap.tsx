import React, { useEffect, useRef, useState } from 'react';
import { Property } from '../types';
import { useProperty } from '../context/PropertyContext';
import { MapPin, Eye, Sparkles, Navigation, Layers } from 'lucide-react';
import L from 'leaflet';

interface InteractiveMapProps {
  properties: Property[];
  singleProperty?: Property;
  height?: string;
  className?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  properties, 
  singleProperty, 
  height = '600px',
  className = ''
}) => {
  const { setSelectedProperty, selectedProperty } = useProperty();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const displayList = singleProperty ? [singleProperty] : properties;

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const defaultCenter: [number, number] = singleProperty 
        ? [singleProperty.location.lat, singleProperty.location.lng]
        : [37.7749, -122.4194];

      const defaultZoom = singleProperty ? 14 : 4;

      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: defaultZoom,
        zoomControl: true,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(map);

      const markersGroup = L.layerGroup().addTo(map);
      markersLayerRef.current = markersGroup;
      mapInstanceRef.current = map;
      setMapReady(true);
    }

    return () => {
      // Clean up map instance on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, []);

  // Update Markers when properties change
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    const map = mapInstanceRef.current;
    const markersGroup = markersLayerRef.current;
    markersGroup.clearLayers();

    if (displayList.length === 0) return;

    const bounds: [number, number][] = [];

    displayList.forEach((prop) => {
      if (!prop.location.lat || !prop.location.lng) return;

      const lat = prop.location.lat;
      const lng = prop.location.lng;
      bounds.push([lat, lng]);

      const formattedPrice = prop.listingType === 'rent'
        ? `$${(prop.price / 1000).toFixed(1)}k/mo`
        : `$${(prop.price / 1000000).toFixed(2)}M`;

      const isCurrentSelected = selectedProperty?.id === prop.id;

      // Custom HTML Pin
      const pinHtml = `
        <div class="custom-price-pin ${prop.featured ? 'custom-price-pin-featured' : ''} ${isCurrentSelected ? 'active' : ''}">
          <span>${formattedPrice}</span>
        </div>
      `;

      const customIcon = L.divIcon({
        html: pinHtml,
        className: 'custom-map-icon',
        iconSize: [80, 30],
        iconAnchor: [40, 15]
      });

      const marker = L.marker([lat, lng], { icon: customIcon });

      // Popup content
      const popupHtml = `
        <div style="font-family: sans-serif; min-width: 220px; padding: 4px;">
          <img src="${prop.images[0]}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;" />
          <div style="font-weight: 800; font-size: 15px; color: #0f172a; margin-bottom: 2px;">
            $${prop.price.toLocaleString()} ${prop.listingType === 'rent' ? '/mo' : ''}
          </div>
          <div style="font-weight: 700; font-size: 13px; color: #1e293b; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${prop.title}
          </div>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 6px;">
            ${prop.bedrooms > 0 ? prop.bedrooms + ' Beds' : 'Studio'} • ${prop.bathrooms} Baths • ${prop.area} sqft
          </div>
          <div style="font-size: 11px; color: #475569; margin-bottom: 8px;">
            📍 ${prop.location.city}, ${prop.location.state}
          </div>
          <button id="map-popup-btn-${prop.id}" style="width: 100%; background: #2563eb; color: white; border: none; padding: 6px 12px; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer;">
            View Details
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        closeButton: true,
        offset: [0, -10]
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`map-popup-btn-${prop.id}`);
        if (btn) {
          btn.onclick = () => {
            setSelectedProperty(prop);
          };
        }
      });

      marker.on('click', () => {
        // Can optionally trigger highlight
      });

      markersGroup.addLayer(marker);
    });

    // Fit map to bounds
    if (bounds.length > 0) {
      if (bounds.length === 1) {
        map.setView(bounds[0], singleProperty ? 14 : 12);
      } else {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
      }
    }
  }, [displayList, selectedProperty]);

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 ${className}`} style={{ height }}>
      {/* Leaflet container */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Floating Info Pill */}
      <div className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-white pointer-events-none">
        <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-bounce" />
        <span>{displayList.length} Properties Mapped</span>
      </div>

      {/* Nearby Radius Marker legend if single property */}
      {singleProperty && (
        <div className="absolute bottom-4 left-4 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
          <p className="font-bold text-slate-900 dark:text-white mb-0.5">Location & Neighborhood</p>
          <p>{singleProperty.location.address}, {singleProperty.location.city}</p>
        </div>
      )}
    </div>
  );
};
