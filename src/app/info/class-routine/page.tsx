import DotPattern from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import React from "react";

const slots = [
  {
    label: "1st Class · Morning",
    time: "7:00–9:00 am",
  },
  {
    label: "2nd Class · Afternoon",
    time: "5:00–6:30 pm",
  },
  {
    label: "3rd Class · Afternoon",
    time: "6:30–8:00 pm",
  },
  {
    label: "4th Class · Evening",
    time: "8:00–10:00 pm",
  },
];

type Cell = {
  text: string;
  color?: string; // tailwind text-color class
};

type Row = {
  day: string;
  dayColor?: string;
  cells: (Cell | null)[];
};

const rows: Row[] = [
  {
    day: "Saturday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "General Class" },
      {
        text: "Brown and Black Belt Class",
        color: "text-amber-700 font-semibold",
      },
    ],
  },
  {
    day: "Sunday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "Adults General Class" },
      { text: "Fighter Class", color: "text-blue-600 font-semibold" },
    ],
  },
  {
    day: "Monday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "Adults General Class" },
      {
        text: "Black Belt Test Coaching Class",
        color: "text-rose-700 font-semibold",
      },
    ],
  },
  {
    day: "Tuesday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "Adults General Class" },
      { text: "Black Belt Class", color: "text-zinc-900 font-extrabold" },
    ],
  },
  {
    day: "Wednesday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "Adults General Class" },
      {
        text: "Black Belt Test Coaching Class",
        color: "text-rose-700 font-semibold",
      },
    ],
  },
  {
    day: "Thursday",
    cells: [
      { text: "General" },
      { text: "Women's, Girls, Kids and Boys General Class" },
      { text: "Adults General Class" },
      { text: "Fighter Class", color: "text-blue-600 font-semibold" },
    ],
  },
  {
    day: "Friday",
    dayColor: "text-rose-600 font-bold",
    cells: [
      {
        text: "Special & Theory Class\n7:00–9:30 am",
        color: "text-rose-600 font-semibold",
      },
      null,
      null,
      {
        text: "6:00–8:00 pm\nFighter Class",
        color: "text-blue-600 font-semibold",
      },
    ],
  },
];

const ClassRoutinePage = () => {
  return (
    <div className="flex w-full flex-col">
      {/* Hero */}
      <div className="relative flex h-175 w-full flex-col items-center justify-center overflow-hidden bg-black md:shadow-xl">
        <p className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-white">
          Class Routine
        </p>
        <DotPattern
          className={cn(
            "mask-[radial-gradient(300px_circle_at_center,white,transparent)] mt-8",
          )}
          height={10}
          width={10}
        />
      </div>

      {/* Table */}
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-zinc-800">
          Daily Class Routine
        </h2>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 shadow-sm">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-900 text-white">
                <th className="border border-zinc-700 px-4 py-6 text-left font-semibold">
                  Day
                </th>
                {slots.map((slot) => (
                  <th
                    key={slot.label}
                    className="border border-zinc-700 px-4 py-6 text-center font-semibold"
                  >
                    <div>{slot.label}</div>
                    <div className="text-xs font-normal text-zinc-400">
                      {slot.time}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.day}
                  className={i % 2 === 0 ? "bg-white" : "bg-zinc-50"}
                >
                  <td
                    className={cn(
                      "border border-zinc-200 px-4 py-8 font-bold uppercase",
                      row.dayColor ?? "text-zinc-800",
                    )}
                  >
                    {row.day}
                  </td>
                  {row.cells.map((cell, j) =>
                    cell === null ? (
                      <td
                        key={j}
                        className="border border-zinc-200 px-4 py-8 text-center text-zinc-400"
                      >
                        —
                      </td>
                    ) : (
                      <td
                        key={j}
                        className={cn(
                          "border border-zinc-200 px-4 py-8 text-center",
                          cell.color ?? "text-zinc-700",
                        )}
                      >
                        {cell.text.split("\n").map((line, k) => (
                          <span key={k} className="block">
                            {line}
                          </span>
                        ))}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClassRoutinePage;
