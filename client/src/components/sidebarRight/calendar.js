"use client";
import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function CalendarCard() {
  const [value, setValue] = useState(new Date());
  return (
    <div className="bg-[#3f529c] text-white rounded-xl p-1">
      <Calendar
        onChange={setValue}
        value={value}
        className="!bg-[#3f529c] !text-white !rounded-xl !border-0 !p-1 [&_.react-calendar__tile]:!rounded-full [&_.react-calendar__tile]:!text-gray-300 [&_.react-calendar__tile]:!py-1 [&_.react-calendar__tile]:!px-1 [&_.react-calendar__tile--active]:!bg-yellow-400 [&_.react-calendar__tile--active]:!text-black [&_.react-calendar__tile--now]:!bg-[#4e5d8a] [&_.react-calendar__tile--now]:!text-white"
      />
    </div>
  );
}
