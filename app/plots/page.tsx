"use client";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useState } from "react";
import PlotCard from "./PlotCard";
import PlotTable from "./PlotTable";

const plotsData: {
  id: string;
  width: number;
  length: number;
  status: "Available" | "Occupied" | "Maintenance";
}[] = [
  { id: "P-101", width: 20, length: 30, status: "Available" },
  { id: "P-102", width: 25, length: 40, status: "Occupied" },
  { id: "P-103", width: 30, length: 50, status: "Maintenance" },
];

export default function PlotsPage() {
  const [view, setView] = useState<"grid" | "table">("grid");

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 ml-60">
        <Topbar />

        {/* <div
          className="min-h-screen bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
          }}
        > */}
          {/* Overlay */}
          <div className="min-h-screen  p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-semibold ">Plot Management</h1>

              <button
                onClick={() => setView(view === "grid" ? "table" : "grid")}
                className="px-4 py-2 rounded-lg bg-white/80 backdrop-blur hover:bg-white"
              >
                {view === "grid" ? "Table View" : "Grid View"}
              </button>
            </div>

            {/* Content */}
            {view === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plotsData.map((plot) => (
                  <PlotCard key={plot.id} plot={plot} />
                ))}
              </div>
            ) : (
              <PlotTable plots={plotsData} />
            )}
          </div>
        </div>
      </div>
    // </div>
  );
}
