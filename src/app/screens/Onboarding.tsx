import React from "react";
import { Link } from "react-router";
import { Briefcase, Compass, Ticket } from "lucide-react";
import logoSrc from "../components/Logo/Vector-3.svg";

export function Onboarding() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 space-y-8 bg-slate-900 text-white">
      <div className="text-center space-y-2">
        <img
          src={logoSrc}
          alt="Navy Yard Connect"
          className="h-20 w-[279px] mx-auto brightness-0 invert"
        />
        <p className="text-slate-400">Select your mode to begin</p>
      </div>
      
      <div className="w-full space-y-4">
        <Link to="/worker" className="block p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:border-[#EA5340] transition-colors group">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-[#EA5340] transition-colors">
              <Briefcase className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Worker</h3>
              <p className="text-sm text-slate-400">Daily commute & campus access</p>
            </div>
          </div>
        </Link>

        <Link to="/visitor" className="block p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:border-[#EA5340] transition-colors group">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-[#EA5340] transition-colors">
              <Compass className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Visitor</h3>
              <p className="text-sm text-slate-400">Exploring the Navy Yard</p>
            </div>
          </div>
        </Link>

        <Link to="/event" className="block p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:border-[#EA5340] transition-colors group">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-[#EA5340] transition-colors">
              <Ticket className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Event Attendee</h3>
              <p className="text-sm text-slate-400">Specific venue navigation</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
