"use client";

import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Event {
  date: Date;
  title: string;
  description: string;
}

export default function CalendarWithEvents() {
  const [date, setDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<Event[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", description: "" });

  const getEventCount = (day: Date) => {
    return events.filter(
      (e) => format(e.date, "yyyy-MM-dd") === format(day, "yyyy-MM-dd")
    ).length;
  };

  const addEvent = () => {
    setEvents([...events, { date, ...newEvent }]);
    setNewEvent({ title: "", description: "" });
    setIsModalOpen(false);
  };

  return (
    <section className=" flex h-full w-full flex-1 flex-col items-center justify-between">
      <div className="flex justify-between items-center w-full">
        <h2 className="text-pretty text-2xl font-semibold">Calendar</h2>
        <Button
          className="rounded-full w-14 h-14 text-xl"
          onClick={() => setIsModalOpen(true)}
        >
          +
        </Button>
      </div>
      <div className="relative bg-pink-50 scale-90">
        <Calendar
          onChange={(d) => setDate(d as Date)}
          value={date}
          tileContent={({ date }) => {
            const count = getEventCount(date);
            return count > 0 ? (
              <span className="text-xs bg-black text-white rounded-full px-1 ml-1">
                {count}
              </span>
            ) : null;
          }}
        />

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Event</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Title"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                className="border rounded p-2"
              />
              <textarea
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, description: e.target.value })
                }
                className="border rounded p-2"
              />
              <Button onClick={addEvent}>Add Event</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
