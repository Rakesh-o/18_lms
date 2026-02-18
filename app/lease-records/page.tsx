import StatCard from "../components/StatCard";
import LeaseTable from "../components/LeaseTable";
import { FileText, CheckCircle, Clock, XCircle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
const leases = [
  {
    leaseId: "LSE-2024-001",
    plotId: "PLT-2024-001",
    name: "Rajesh Kumar",
    start: "2024-03-01",
    end: "2025-03-01",
    status: "Active" as const,
  },
  {
    leaseId: "LSE-2024-017",
    plotId: "PLT-2024-017",
    name: "Ananya Sharma",
    start: "2022-05-15",
    end: "2024-06-15",
    status: "Expiring Soon" as const,
  },
  {
    leaseId: "LSE-2023-005",
    plotId: "PLT-2023-005",
    name: "Deepak Mehta",
    start: "2023-07-20",
    end: "2024-07-20",
    status: "Active" as const,
  },
  {
    leaseId: "LSE-2022-004",
    plotId: "PLT-2022-004",
    name: "Pooja Sharma",
    start: "2022-01-10",
    end: "2023-03-23",
    status: "Terminated" as const,
  },
];

export default function LeaseRecordsPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-60">
        <Topbar />

        <div className="p-6 space-y-6">

          <h1 className="text-2xl font-semibold">
            Lease Records
          </h1>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <StatCard
              title="Total Leases"
              value={75}
              // icon={<FileText className="h-6 w-6 text-orange-600" />}
              // color="bg-orange-200"
            />
            <StatCard
              title="Active Leases"
              value={60}
              // icon={<CheckCircle className="h-6 w-6 text-green-600" />}
              // color="bg-green-200"
            />
            <StatCard
              title="Expiring Soon"
              value={5}
              // icon={<Clock className="h-6 w-6 text-yellow-600" />}
              // color="bg-yellow-200"
            />
            <StatCard
              title="Terminated Leases"
              value={10}
              // icon={<XCircle className="h-6 w-6 text-red-600" />}
              // color="bg-red-200"
            />
          </div>

          <input
            placeholder="Search leases..."
            className="w-full mt-6 mb-4 px-4 py-2 border rounded-md bg-white text-sm
        placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <LeaseTable leases={leases} />
        </div>
      </div>
    </div>
  );
}
