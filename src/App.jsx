import React, { useState } from "react";
import WaitlistForm from "./components/WaitlistForm";
import StaffDashboard from "./components/StaffDashboard";

export default function App() {
  const [view, setView] = useState("form");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-10 text-gray-800">
        The Little Learning House
      </h1>

      <div className="flex flex-col gap-5 w-64">
        <button 
          onClick={()=> setView("form")}
          className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
          Join the Waitlist
        </button>

        <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
          Login Family Profile
        </button>

        <button 
          onClick={()=> setView("staff")}
          className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
          Login Staff
        </button>
      </div>

      {view === "form" && <WaitlistForm/>}
      {view === "staff" && <StaffDashboard/>}


      <p className="mt-12 text-gray-500 text-sm">
        Manage your daycare registrations easily
      </p>
    </div>
  );
}
