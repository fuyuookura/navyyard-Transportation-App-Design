import React, { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, Clock, MapPin, Building, Calendar, ChevronRight } from "lucide-react";

export function StopDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("now");

  return (
    <div className="h-full bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Header with Back Button */}
      <div className="bg-slate-900 text-white pt-12 pb-6 px-6 rounded-b-[2.5rem] shadow-xl z-10 relative">
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors">
          <ArrowLeft size={20} />
        </button>
        
        <div className="mt-8 text-center">
          <div className="inline-block bg-[#EA5340] text-xs font-bold px-3 py-1 rounded-full mb-3">STOP #{id || "01"}</div>
          <h1 className="text-3xl font-bold mb-1">Building 77</h1>
          <div className="flex items-center justify-center space-x-2 text-slate-400 text-sm">
            <MapPin size={14} />
            <span>150m away • Flushing Ave Entrance</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-24 space-y-8">
        
        {/* Tabs */}
        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-100 flex">
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'now' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            onClick={() => setActiveTab('now')}
          >
            NOW
          </button>
          <button 
            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'schedule' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
            onClick={() => setActiveTab('schedule')}
          >
            SCHEDULE
          </button>
        </div>

        {/* Shuttle List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">Next Shuttles</h2>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-[#EA5340] transition-colors">
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                <Clock size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">2 <span className="text-sm font-normal text-slate-500">min</span></div>
                <div className="text-xs font-medium text-slate-500">Shuttle A • Electric Autonomous</div>
              </div>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between opacity-60">
            <div className="flex items-center space-x-4">
              <div className="bg-slate-100 text-slate-500 p-3 rounded-xl">
                <Clock size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">12 <span className="text-sm font-normal text-slate-500">min</span></div>
                <div className="text-xs font-medium text-slate-500">Shuttle B • Following</div>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Buildings Horizontal Scroll */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">Nearby</h2>
          <div className="flex space-x-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
             {/* Card 1 */}
             <div className="min-w-[160px] bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col space-y-3">
               <div className="bg-[#eef1f5] w-10 h-10 rounded-full flex items-center justify-center text-[#24313f]">
                 <Building size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 text-sm">Building 77</h3>
                 <p className="text-xs text-slate-500">Food Hall & Tech Hub</p>
               </div>
             </div>

             {/* Card 2 */}
             <div className="min-w-[160px] bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col space-y-3">
               <div className="bg-[#EA5340] w-10 h-10 rounded-full flex items-center justify-center text-[#EA5340]">
                 <Calendar size={20} className="text-white" />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 text-sm">Yard Center</h3>
                 <p className="text-xs text-slate-500">Exhibition Space</p>
               </div>
             </div>

             {/* Card 3 */}
             <div className="min-w-[160px] bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col space-y-3">
               <div className="bg-slate-50 w-10 h-10 rounded-full flex items-center justify-center text-slate-600">
                 <MapPin size={20} className="text-slate-600" />
               </div>
               <div>
                 <h3 className="font-bold text-slate-900 text-sm">Ferry Dock</h3>
                 <p className="text-xs text-slate-500">NYC Ferry</p>
               </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
