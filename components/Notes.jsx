"use client";
import { useState, useEffect } from "react";

export default function Notes() {
    const [note, setNote] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("calendar-note") || "";
        }
        return "";
    });

    return (
        <div className="p-4 border-t">
            <h3 className="font-semibold mb-2 text-gray-800">Notes</h3>
            <textarea
                value={note}
                onChange={(e) => {
                    setNote(e.target.value);
                    localStorage.setItem("calendar-note", e.target.value);
                }}
                className="w-full border rounded-lg p-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
                rows={3}
                placeholder="Write your notes..."
            />
        </div>
    );
}