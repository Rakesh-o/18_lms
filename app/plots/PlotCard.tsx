"use client";

import { useState } from "react";
import Link from "next/link";

type Plot = {
  id: string;
  width: number;
  length: number;
  status: "Available" | "Occupied" | "Maintenance";
};

export default function PlotCard({ plot }: { plot: Plot }) {
  const [isEditing, setIsEditing] = useState(false);
  const [width, setWidth] = useState(plot.width);
  const [length, setLength] = useState(plot.length);

  const statusStyles = {
    Available: "bg-green-500",
    Occupied: "bg-red-500",
    Maintenance: "bg-yellow-500",
  };

  return (
    <div className="relative rounded-2xl bg-white/80 backdrop-blur-md shadow-lg p-5">
      {/* Status Badge */}
      <span
        className={`absolute top-3 right-3 text-xs text-white px-3 py-1 rounded-full ${statusStyles[plot.status]}`}
      >
        {plot.status}
      </span>

      {/* Plot Number */}
      <h2 className="text-lg font-semibold mb-2">{plot.id}</h2>

      {/* Dimensions */}
      {!isEditing ? (
        <p className="text-sm text-gray-700">
          Dimensions: {width} x {length}
        </p>
      ) : (
        <div className="flex gap-2 mt-2">
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-20 px-2 py-1 border rounded"
            placeholder="Width"
          />
          <input
            type="number"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-20 px-2 py-1 border rounded"
            placeholder="Length"
          />
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-4 text-sm">
        {!isEditing ? (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </button>

            <Link
              href={`/plots/${plot.id}/view`}
              className="text-indigo-600 hover:underline"
            >
              View Map
            </Link>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(false)}
              className="text-green-600 hover:underline"
            >
              Save
            </button>
            <button
              onClick={() => {
                setWidth(plot.width);
                setLength(plot.length);
                setIsEditing(false);
              }}
              className="text-gray-600 hover:underline"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}
