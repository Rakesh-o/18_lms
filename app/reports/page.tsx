import StatCard from "../components/StatCard2";
import DateRangeBar from "../components/DateRangeBar";
import PaymentsChart from "../components/PaymentsChart";
import LeaseStatusChart from "../components/LeaseStatusChart";
import RecentActivityTable from "../components/RecentActivityTable";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
export default function ReportsPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
          <Sidebar />
    
          <div className="flex-1 ml-60">
            <Topbar />
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Reports</h1>

      <DateRangeBar />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Payments" value="₹1,47,500" type="payments" />
        <StatCard title="Total Penalties" value="₹8,250" type="penalties" />
        <StatCard title="Active Leases" value="60" type="active" />
        <StatCard title="Expiring Soon" value="5" type="expiring" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PaymentsChart />
        <LeaseStatusChart />
      </div>

      <RecentActivityTable />
    </div>
    </div>
    </div>
  );
}
