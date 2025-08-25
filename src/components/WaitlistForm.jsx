import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function WaitlistForm() {

    const [formData, setFormData] = useState({
        parent_name: "",
        child_name: "",
        child_dob: "",
        email: "",
        phone: "",
        notes: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});

    function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field as user fixes it
    setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    function validate(values) {
        const newErrors = {};
        if (!values.parent_name.trim()) newErrors.parent_name = "Parent name is required.";
        if (!values.child_name.trim()) newErrors.child_name = "Child name is required.";
        if (!values.child_dob) newErrors.child_dob = "Child's Date of Birth is required.";
        if (!values.email.trim()) newErrors.email = "Email address is required.";
        else if (!values.email.includes("@")) newErrors.email = "A valid email address is required.";
        return newErrors;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");
        const v = validate(formData);
        if (Object.keys(v).length > 0) {
            setErrors(v);
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.from("waitlist").insert([formData]);
            if (error) {
                console.error(error);
                setMessage("❌ Error submitting form. Please try again.");
            } else {
                setMessage("✅ Your waitlist request has been submitted!");
                setFormData({
                    parent_name: "",
                    child_name: "",
                    child_dob: "",
                    email: "",
                    phone: "",
                    notes: "",
                });
            setErrors({});
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Join the Waitlist</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Parent Name *</span>
                    <input 
                        type="text"
                        name="parent_name"
                        value={formData.parent_name}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                    {errors.parent_name && <p className="text-red-600 text-sm">{errors.parent_name}</p>}
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Child Name *</span>
                    <input 
                        type="text" 
                        name="child_name" 
                        value={formData.child_name}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                    {errors.child_name && <p className="text-red-600 text-sm">{errors.child_name}</p>}
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Child Date of Birth *</span>
                    <input 
                        type="date"
                        name="child_dob"
                        value={formData.child_dob}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                    {errors.child_dob && <p className="text-red-600 text-sm">{errors.child_dob}</p>}
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Email *</span>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                    {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Phone (optional)</span>
                    <input 
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Notes</span>
                    <input 
                        type="text" 
                        name="notes" 
                        value={formData.notes}
                        onChange={handleChange}
                        required
                        className="border p-2 rounded"
                    />
                </label>

                <button
                    type="submit"
                    disabled={loading}
                    className={`bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition ${
                        loading ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </form>

            {message && (
                <p className="mt-4 text-sm" aria-live="polite">
                    {message}
                </p>
            )}
        </div>
    );
}