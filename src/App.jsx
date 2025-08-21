import React from "react";

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-10 text-gray-800">
        The Little Learning House
      </h1>

      <div className="flex flex-col gap-5 w-64">
        <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
          Join the Waitlist
        </button>
        <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
          Login Family Profile
        </button>
        <button className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
          Login Staff
        </button>
      </div>

      <p className="mt-12 text-gray-500 text-sm">
        Manage your daycare registrations easily
      </p>
    </div>
  );
}
