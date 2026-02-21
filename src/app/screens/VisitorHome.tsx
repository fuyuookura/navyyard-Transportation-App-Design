import React, { useState } from "react";
import { Link } from "react-router";
import { Calendar, Coffee, Map as MapIcon, Anchor, Search } from "lucide-react";
import Map, { Source, Layer, Marker } from "react-map-gl/mapbox";
import { MAPBOX_TOKEN, MAP_STYLE } from "../config";

const routeGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: {
        fill: "rgba(230, 18, 18, 1)",
        stroke: "rgba(238, 0, 0, 1)",
        "stroke-width": 3,
      },
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [-73.97653, 40.7022174],
          [-73.978953, 40.7006287],
          [-73.9781803, 40.6999038],
          [-73.9786256, 40.6996456],
          [-73.9777612, 40.6989307],
          [-73.9772896, 40.6990002],
          [-73.976805, 40.6986427],
          [-73.976268, 40.6987619],
          [-73.9749149, 40.6996133],
          [-73.9736223, 40.70044],
          [-73.9726793, 40.6996456],
          [-73.9686845, 40.6994967],
          [-73.9687107, 40.6991193],
          [-73.9731901, 40.6992484],
          [-73.9744344, 40.698454],
          [-73.9746832, 40.6983845],
          [-73.9748142, 40.6980171],
          [-73.9805771, 40.6982455],
          [-73.9804593, 40.6997052],
          [-73.9786518, 40.6996555],
          [-73.978678, 40.6996754],
        ],
      },
    },
  ],
};

const blueRoutesGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: { stroke: "rgba(34, 137, 255, 1)", "stroke-width": 3 },
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [-73.9708989, 40.7070328],
          [-73.9709148, 40.7058305],
          [-73.9705341, 40.7046522],
          [-73.9676475, 40.7028847],
          [-73.9682026, 40.7023677],
          [-73.9709465, 40.7040751],
          [-73.9708989, 40.7044358],
          [-73.9705341, 40.7046642],
          [-73.9707403, 40.7050369],
          [-73.9719616, 40.7059026],
          [-73.9719616, 40.7059026],
          [-73.9719616, 40.7059026],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: { stroke: "#2289ff", "stroke-width": 3 },
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [-73.968268, 40.7024225],
          [-73.9684368, 40.7021025],
          [-73.9685212, 40.7004066],
          [-73.9686479, 40.6998947],
          [-73.9686901, 40.6990787],
          [-73.9733117, 40.6992227],
          [-73.9726364, 40.6996867],
          [-73.9687534, 40.6995427],
        ],
      },
    },
  ],
};

const greenRouteGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: { stroke: "rgba(49, 172, 0, 1)", "stroke-width": 3 },
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [-73.9791915, 40.7053636],
          [-73.9796834, 40.7034146],
          [-73.9795269, 40.7030248],
          [-73.9788339, 40.7029231],
          [-73.9789903, 40.7022113],
          [-73.977962, 40.7020249],
          [-73.9775372, 40.7015843],
          [-73.9789233, 40.7006521],
          [-73.9782079, 40.6999234],
          [-73.9786997, 40.6996183],
          [-73.9778502, 40.6989742],
          [-73.9772243, 40.6989742],
          [-73.9767772, 40.6986861],
          [-73.9762406, 40.6988217],
          [-73.9736698, 40.7004657],
          [-73.9726861, 40.6996183],
          [-73.9726638, 40.6996522],
        ],
      },
    },
  ],
};

export function VisitorHome() {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-slate-50">
      {/* Top Banner - Events */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-6 rounded-b-3xl shadow-lg z-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 rotate-12 -mr-10 -mt-10">
          <Anchor size={150} />
        </div>
        <div className="relative z-10">
          <h2 className="text-sm uppercase tracking-widest text-blue-300 font-bold mb-1">Welcome</h2>
          <h1 className="text-2xl font-bold mb-4">Explore the Yard</h1>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 flex items-center space-x-3">
            <div className="bg-[#EA5340] p-2 rounded-lg shrink-0">
              <Calendar size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">Art in the Docks Tour</h3>
              <p className="text-xs text-blue-100">Starts in 30 mins • Bldg 77</p>
            </div>
            <button className="bg-white text-slate-900 text-xs font-bold py-1.5 px-3 rounded-md hover:bg-blue-50 transition-colors">
              JOIN
            </button>
          </div>
        </div>
      </div>
  
      {/* Map Area */}
      <div className="flex-1 bg-slate-200 relative overflow-hidden min-h-0">
        <Map
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{
            longitude: -73.9722,
            latitude: 40.70302,
            zoom: 13.12,
          }}
          style={{ width: "100%", height: "100%" }}
          mapStyle={MAP_STYLE}
          scrollZoom={false}
          onLoad={() => setMapReady(true)}
        >
          {mapReady && (
            <>
              <Source id="route" type="geojson" data={routeGeoJSON}>
                <Layer
                  id="route-line"
                  type="line"
                  paint={{
                    "line-color": "#ee0000",
                    "line-width": 3,
                  }}
                  layout={{
                    "line-join": "round",
                    "line-cap": "round",
                  }}
                />
              </Source>

              <Source id="blue-routes" type="geojson" data={blueRoutesGeoJSON}>
                <Layer
                  id="blue-routes-line"
                  type="line"
                  paint={{
                    "line-color": "#2289ff",
                    "line-width": 3,
                  }}
                  layout={{
                    "line-join": "round",
                    "line-cap": "round",
                  }}
                />
              </Source>

              <Source id="green-route" type="geojson" data={greenRouteGeoJSON}>
                <Layer
                  id="green-route-line"
                  type="line"
                  paint={{
                    "line-color": "#31ac00",
                    "line-width": 3,
                  }}
                  layout={{
                    "line-join": "round",
                    "line-cap": "round",
                  }}
                />
              </Source>

              {/* POIs – fixed to map coordinates, move with pan/zoom */}
              <Marker longitude={-73.969344} latitude={40.698477} anchor="bottom">
                <div className="group cursor-pointer flex flex-col items-center">
                  <div className="bg-slate-900 text-white p-2 rounded-lg shadow-lg flex items-center space-x-2 group-hover:scale-110 transition-transform whitespace-nowrap">
                    <Coffee size={14} />
                    <span className="text-xs font-bold">Russ & Daughters</span>
                  </div>
                  <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
                </div>
              </Marker>
              <Marker longitude={-73.972262} latitude={40.708693} anchor="bottom">
                <div className="group cursor-pointer flex flex-col items-center">
                  <div className="bg-blue-600 text-white p-2 rounded-lg shadow-lg flex items-center space-x-2 group-hover:scale-110 transition-transform whitespace-nowrap">
                    <Anchor size={14} />
                    <span className="text-xs font-bold">Ferry Dock</span>
                  </div>
                  <div className="w-2 h-2 bg-blue-600 rotate-45 -mt-1" />
                </div>
              </Marker>
            </>
          )}
        </Map>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-[1]"></div>

        {/* Floating Search Bar */}
        <div className="absolute top-4 left-4 right-4 z-10">
           <div className="bg-white shadow-md rounded-full p-3 flex items-center space-x-3 border border-slate-100">
             <Search className="text-slate-400" size={18} />
             <input type="text" placeholder="Find buildings, food, art..." className="bg-transparent text-sm w-full focus:outline-none text-slate-700 placeholder-slate-400" />
           </div>
        </div>
      </div>

      {/* Bottom Action Sheet */}
      <div className="bg-white border-t border-slate-200 p-4 pb-8 z-20 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Discover</h3>
        <div className="grid grid-cols-4 gap-2">
          <button className="flex flex-col items-center justify-center space-y-2 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
              <MapIcon size={20} />
            </div>
            <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">Map</span>
          </button>
          
          <button className="flex flex-col items-center justify-center space-y-2 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
            <div className="w-12 h-12 bg-[#EA5340] text-white rounded-full flex items-center justify-center group-hover:bg-[#EA5340]/80 group-hover:text-white transition-all shadow-sm">
              <Calendar size={20} />
            </div>
            <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">Events</span>
          </button>

          <button className="flex flex-col items-center justify-center space-y-2 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
              <Coffee size={20} />
            </div>
            <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">Food</span>
          </button>

          <button className="flex flex-col items-center justify-center space-y-2 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
              <Anchor size={20} />
            </div>
            <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">Walk</span>
          </button>
        </div>
      </div>
    </div>
  );
}
