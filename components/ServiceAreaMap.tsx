"use client";

import { Map, MapMarker, MapRoute, MarkerContent, MarkerLabel } from "@/components/ui/map";

const serviceAreas = [
  // Source: OpenStreetMap Nominatim, queried for these concrete local landmarks.
  { name: "Vega", latitude: 59.1855293, longitude: 18.13493 },
  { name: "Haninge", latitude: 59.1676451, longitude: 18.1409008 },
  { name: "Huddinge", latitude: 59.2362553, longitude: 17.9795751 },
  { name: "Stockholm", latitude: 59.3298746, longitude: 18.0575007 },
  { name: "Nacka", latitude: 59.3097793, longitude: 18.1641409 },
  { name: "Tyresö", latitude: 59.2437149, longitude: 18.2304311 },
];

// Coordinates are stored as latitude/longitude above. MapLibre expects [longitude, latitude].
const routeCoordinates = serviceAreas.map((area) => [
  area.longitude,
  area.latitude,
] as [number, number]);

export function ServiceAreaMap() {
  return (
    <Map
      theme="light"
      center={[18.0575007, 59.3298746]}
      zoom={9.1}
      bearing={-11}
      pitch={26}
      interactive={false}
      attributionControl={false}
      className="h-full w-full"
    >
      <MapRoute
        coordinates={routeCoordinates}
        color="#111827"
        width={2}
        opacity={0.22}
        dashArray={[1.2, 1.8]}
        interactive={false}
      />
      {serviceAreas.map((area, index) => (
        <MapMarker
          key={area.name}
          longitude={area.longitude}
          latitude={area.latitude}
          offset={[0, -4]}
        >
          <MarkerContent className="cursor-default">
            <span
              className={[
                "block rounded-full border-2 border-white bg-foreground shadow-[0_8px_24px_rgba(15,23,42,0.22)]",
                index === 0 ? "size-3.5" : "size-2.5",
              ].join(" ")}
            />
            {index < 4 && (
              <MarkerLabel
                position="bottom"
                className="rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-semibold text-foreground shadow-sm"
              >
                {area.name}
              </MarkerLabel>
            )}
          </MarkerContent>
        </MapMarker>
      ))}
    </Map>
  );
}
