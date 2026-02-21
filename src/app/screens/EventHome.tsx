import React, { useState } from "react";
import { Navigation, Users, LogOut, Ticket, Clock, MapPin } from "lucide-react";
import Map, { Source, Layer, Marker } from "react-map-gl/mapbox";
import { MAPBOX_TOKEN, MAP_STYLE } from "../config";

const eventRouteGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: { stroke: "#EA5340", "stroke-width": 4 },
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [-73.9677487, 40.697735],
          [-73.9676667, 40.6990482],
          [-73.9666213, 40.6990016],
          [-73.9664983, 40.7015269],
          [-73.9665393, 40.7015113],
        ],
      },
    },
  ],
};

export function EventHome() {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-slate-900 text-white">
      {/* Top Banner - Ticket Style */}
      <div className="bg-slate-800 p-6 pb-8 border-b border-dashed border-slate-600 relative rounded-b-[2rem]">
        <div className="flex justify-between items-start mb-4">
           <div>
             <h2 className="text-xs font-bold text-[#EA5340] uppercase tracking-widest mb-1">Upcoming Event</h2>
             <h1 className="text-2xl font-bold">Tech Week Kickoff</h1>
           </div>
           <div className="bg-slate-700 p-2 rounded-lg">
             <Ticket size={24} className="text-white" />
           </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-slate-400" />
            <span className="font-semibold text-lg">3:00 PM</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin size={16} className="text-slate-400" />
            <span className="font-semibold text-lg">Bldg 77</span>
          </div>
        </div>

        {/* Notches for ticket effect */}
        <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-slate-900 rounded-full"></div>
        <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-slate-900 rounded-full"></div>
      </div>

      {/* Map Area - Dark Mode Route */}
      <div className="flex-1 relative bg-slate-900 min-h-0">
        <Map
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{
            longitude: -73.967982,
            latitude: 40.700584,
            zoom: 15.55,
          }}
          style={{ width: "100%", height: "100%" }}
          mapStyle={MAP_STYLE}
          scrollZoom={false}
          onLoad={() => setMapReady(true)}
        >
          {mapReady && (
            <>
              <Source id="event-route" type="geojson" data={eventRouteGeoJSON}>
                <Layer
                  id="event-route-line"
                  type="line"
                  paint={{
                    "line-color": "#EA5340",
                    "line-width": 4,
                    "line-dasharray": [2, 2],
                  }}
                  layout={{
                    "line-join": "round",
                    "line-cap": "round",
                  }}
                />
              </Source>
              <Marker longitude={-73.966883} latitude={40.701635} anchor="center">
                <div className="bg-slate-800 text-white px-4 py-2 rounded-full border border-[#EA5340] shadow-[0_0_15px_rgba(249,115,22,0.5)] whitespace-nowrap">
                  <span className="font-bold">ETA 5 min</span>
                </div>
              </Marker>
            </>
          )}
        </Map>
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-[1]" />
      </div>

      {/* Bottom Actions */}
      <div className="bg-slate-800 p-4 pb-8 rounded-t-3xl border-t border-slate-700">
        <div className="space-y-3">
            <button className="w-full bg-[#EA5340] hover:bg-[#EA5340]/80 text-white p-4 rounded-xl flex items-center justify-center space-x-3 transition-all font-bold shadow-lg shadow-[#EA5340]/20 active:scale-[0.98]">
            <Navigation size={20} />
            <span>Start Route</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button className="bg-slate-700 hover:bg-slate-600 text-slate-200 p-3 rounded-xl flex items-center justify-center space-x-2 transition-all font-medium border border-slate-600">
              <LogOut size={18} />
              <span>Exit Plan</span>
            </button>
            <button className="bg-slate-700 hover:bg-slate-600 text-slate-200 p-3 rounded-xl flex items-center justify-center space-x-2 transition-all font-medium border border-slate-600">
              <Users size={18} />
              <span>Crowd: Low</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
