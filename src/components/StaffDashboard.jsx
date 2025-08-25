import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function StaffDashboard() {
    const [waitlist, setWaitlist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWaitlist();
    }, []);

    async function fetchWaitlist() {
        setLoading(true);
        const { data, error } = await supabase
            .from("waitlist")
            .select("*")
            .order("submitted_at", { ascending: true });

         
console.log("Supabase error full:", error);
        if (error) {
            console.log("Error fetching waitlist:", error);
        } else {
            setWaitlist(data);
        } 
        setLoading(false);
    }

    return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Waitlist Dashboard</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Parent Name</th>
              <th className="border px-4 py-2">Child Name</th>
              <th className="border px-4 py-2">DOB</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Phone</th>
              <th className="border px-4 py-2">Notes</th>
              <th className="border px-4 py-2">Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {waitlist.map((entry) => (
              <tr key={entry.id} className="even:bg-gray-50">
                <td className="border px-4 py-2">{entry.parent_name}</td>
                <td className="border px-4 py-2">{entry.child_name}</td>
                <td className="border px-4 py-2">{entry.child_dob}</td>
                <td className="border px-4 py-2">{entry.email}</td>
                <td className="border px-4 py-2">{entry.phone}</td>
                <td className="border px-4 py-2">{entry.notes}</td>
                <td className="border px-4 py-2">{entry.submitted_at.split("T")[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    )
}