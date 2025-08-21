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


    return (
        <div>
            <h2>Join the Waitlist</h2>
        </div>
    );

}