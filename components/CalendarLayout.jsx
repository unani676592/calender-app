"use client";

export default function CalendarLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden">
                {children}
            </div>
        </div>
    );
}