"use client";
import React, { useEffect, useState } from "react";

const TimeAndDateCard = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return null;

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="col-start-8 col-end-13 row-start-6 row-end-7 border-2 rounded-2xl bg-white shadow-md flex flex-col justify-center items-center text-neutral-700">
      {time ? (
        <>
          <h1 className="text-3xl font-bold">{formattedTime}</h1>
          <p className="text-lg">{formattedDate}</p>
        </>
      ) : (
        <span className="text-gray-400">Loading...</span>
      )}
    </div>
  );
};

export default TimeAndDateCard;
