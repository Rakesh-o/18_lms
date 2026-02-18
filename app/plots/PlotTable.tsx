"use client";

import { useState } from "react";
import Link from "next/link";

type Plot = {
  id: string;
  width: number;
  length: number;
  status: "Available" | "Occupied" | "Maintenance";
};

export default function PlotTable({ plots }: { plots: Plot[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWidth, setEditWidth] = useState(0);
  const [editLength, setEditLength] = useState(0);

  const statusStyles = {
    Available: "text-green-400",
    Occupied: "text-red-400",
    Maintenance: "text-yellow-400",
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-white/60">
          <tr>
            <th className="p-3 text-left">Plot</th>
            <th className="p-3 text-left">Width</th>
            <th className="p-3 text-left">Length</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {plots.map((plot) => (
            <tr key={plot.id} className="border-t border-white/40">
              <td className="p-3 font-medium">{plot.id}</td>

              {editingId === plot.id ? (
                <>
                  <td className="p-3">
                    <input
                      type="number"
                      value={editWidth}
                      onChange={(e) =>
                        setEditWidth(Number(e.target.value))
                      }
                      className="w-20 px-2 py-1 rounded"
                    />
                  </td>
                  <td className="p-3">
                    <input
                      type="number"
                      value={editLength}
                      onChange={(e) =>
                        setEditLength(Number(e.target.value))
                      }
                      className="w-20 px-2 py-1 rounded"
                    />
                  </td>
                </>
              ) : (
                <>
                  <td className="p-3">{plot.width}</td>
                  <td className="p-3">{plot.length}</td>
                </>
              )}

              <td
                className={`p-3 font-semibold ${statusStyles[plot.status]}`}
              >
                {plot.status}
              </td>

              <td className="p-3 space-x-3 text-sm">
                {editingId === plot.id ? (
                  <>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-gray-600"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(plot.id);
                        setEditWidth(plot.width);
                        setEditLength(plot.length);
                      }}
                      className="text-blue-600"
                    >
                      Edit
                    </button>

                    <Link
                      href={`/plots/${plot.id}/view`}
                      className="text-indigo-600"
                    >
                      View Map
                    </Link>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
