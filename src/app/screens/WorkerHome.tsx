import React, { useState } from "react";
import { Link } from "react-router";
import { TriangleAlert, Clock, MapPin, Zap, Bookmark, Calendar } from "lucide-react";
import Map, { Source, Layer } from "react-map-gl/mapbox";
import { MAPBOX_TOKEN, MAP_STYLE } from "../config";

const routeGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: { fill: "rgba(230, 18, 18, 1)", stroke: "rgba(238, 0, 0, 1)", "stroke-width": 3 },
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

export function WorkerHome() {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="h-full bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white p-4 pb-6 rounded-b-3xl shadow-lg z-10 relative">
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm font-semibold text-[#EA5340] tracking-wider">NAVY YARD UPDATE</div>
          <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">LIVE</div>
        </div>
        <div className="flex items-start space-x-3 bg-slate-800 p-3 rounded-xl border border-slate-700/50">
          <TriangleAlert className="text-yellow-500 shrink-0 mt-0.5" size={18} />
          <div>
            <p className="text-sm font-medium">Shuttle B running 5 min late due to construction on Flushing Ave.</p>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 bg-slate-200 relative overflow-hidden min-h-0">
        <Map
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{
            longitude: -73.9737,
            latitude: 40.6978,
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
                  paint={{ "line-color": "#ee0000", "line-width": 3 }}
                  layout={{ "line-join": "round", "line-cap": "round" }}
                />
              </Source>
              <Source id="blue-routes" type="geojson" data={blueRoutesGeoJSON}>
                <Layer
                  id="blue-routes-line"
                  type="line"
                  paint={{ "line-color": "#2289ff", "line-width": 3 }}
                  layout={{ "line-join": "round", "line-cap": "round" }}
                />
              </Source>
              <Source id="green-route" type="geojson" data={greenRouteGeoJSON}>
                <Layer
                  id="green-route-line"
                  type="line"
                  paint={{ "line-color": "#31ac00", "line-width": 3 }}
                  layout={{ "line-join": "round", "line-cap": "round" }}
                />
              </Source>
            </>
          )}
        </Map>

        {/* Map Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-xl animate-pulse ring-4 ring-blue-500/20"></div>
        </div>

        {/* Nearby Stops Overlay */}
        <div className="absolute bottom-6 left-4 right-4 space-y-3 z-10">
          <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center space-x-2">
                <div className="bg-slate-900 p-1.5 rounded-lg">
                  <MapPin className="text-white" size={16} />
                </div>
                <span className="font-semibold text-slate-900">Building 77 Stop</span>
              </div>
              <span className="text-xs text-slate-500 font-medium">150m away</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <div className="text-3xl font-bold text-slate-900">2 <span className="text-sm font-normal text-slate-500">min</span></div>
                <div className="text-xs text-green-600 font-medium flex items-center mt-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                  On Time
                </div>
              </div>
              <Link to="/stop/1" className="bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors">
                VIEW
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Sheet */}
      <div className="bg-white border-t border-slate-200 p-4 pb-8 z-20 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#EA5340]/10 hover:bg-[#EA5340]/30 active:scale-95 transition-all group border border-transparent">
            <div className="bg-[#EA5340] text-white p-3 rounded-full mb-2 shadow-sm group-hover:shadow-md transition-all">
              <Zap size={20} fill="currentColor" className="text-white" />
            </div>
            <span className="text-xs font-semibold text-slate-700">Fast Route</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 transition-all group border border-slate-100">
            <div className="bg-slate-900 text-white p-3 rounded-full mb-2 shadow-sm group-hover:shadow-md transition-all">
              <Clock size={20} />
            </div>
            <span className="text-xs font-semibold text-slate-700">Schedule</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 transition-all group border border-slate-100">
            <div className="bg-slate-900 text-white p-3 rounded-full mb-2 shadow-sm group-hover:shadow-md transition-all">
              <Bookmark size={20} />
            </div>
            <span className="text-xs font-semibold text-slate-700">Saved</span>
          </button>
        </div>
      </div>
    </div>
  );
}
