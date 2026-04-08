"use client";

import { useState } from "react";
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
} from "date-fns";

export default function CalendarGrid() {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const start = startOfMonth(new Date(2026, 3)); // April 2026
    const end = endOfMonth(start);
    const days = eachDayOfInterval({ start, end });

    return (
        <div className="p-6">
            {/* Selected Range Display */}
            <div className="mb-3 text-gray-700">
                {startDate && !endDate && (
                    <p>Start: {format(startDate, "dd MMM yyyy")}</p>
                )}
                {startDate && endDate && (
                    <p>
                        {format(startDate, "dd MMM")} → {format(endDate, "dd MMM")}
                    </p>
                )}
            </div>

            {/* Days Header */}
            <div className="grid grid-cols-7 text-center mb-2 font-semibold text-gray-700">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                    <div key={d}>{d}</div>
                ))}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-7 gap-2 text-center">
                {days.map((day) => {
                    const today = new Date();

                    const isStart =
                        startDate &&
                        day.toDateString() === startDate.toDateString();

                    const isEnd =
                        endDate &&
                        day.toDateString() === endDate.toDateString();

                    const isInRange =
                        startDate &&
                        endDate &&
                        day > startDate &&
                        day < endDate;

                    const isToday =
                        day.toDateString() === today.toDateString();

                    return (
                        <div
                            key={day.toISOString()}
                            onClick={() => {
                                if (!startDate || (startDate && endDate)) {
                                    setStartDate(day);
                                    setEndDate(null);
                                } else if (day > startDate) {
                                    setEndDate(day);
                                } else {
                                    setStartDate(day);
                                    setEndDate(null);
                                }
                            }}
                            className={`p-2 rounded-lg border cursor-pointer text-gray-800
                ${isStart ? "bg-blue-500 text-white" : ""}
                ${isEnd ? "bg-blue-500 text-white" : ""}
                ${isInRange ? "bg-blue-200" : ""}
                ${isToday ? "border-blue-500 font-bold" : ""}
                hover:bg-blue-100 transition
              `}
                        >
                            {format(day, "d")}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}