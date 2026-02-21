import React from "react";
import { Outlet, useLocation } from "react-router";

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full bg-slate-100 flex justify-center font-sans text-slate-900 selection:bg-[#EA5340] selection:text-white">
      {/* 
        Mobile Container
        - Max width restricted for desktop view (simulating mobile size)
        - Full width on mobile devices
        - "pb-safe" and "pt-safe" can be approximated with padding utilities or custom styles
      */}
      <div className="w-full max-w-[430px] min-h-screen bg-slate-900 relative shadow-2xl flex flex-col">
        
        {/* Safe Area Spacer (Top) - Leaves space for status bar/notch */}
        {/* Using slate-900 to match the dark headers of the app screens */}
        <div className="h-14 w-full shrink-0 bg-slate-900 z-50" />

        {/* Screen Content */}
        <div className="flex-1 relative flex flex-col overflow-hidden bg-slate-50">
           <Outlet />
        </div>
      </div>
    </div>
  );
}
