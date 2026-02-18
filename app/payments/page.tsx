import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";

import PaymentTable from "../components/PaymentTable"
import PenaltyTable from "../components/PenaltyTable"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* <Sidebar /> */}

      <div className="flex-1 ml-60">
        {/* <Topbar /> */}

         <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />

        <main className="p-6">
          <h2 className="text-xl font-semibold mb-1">
            Payment & Penalty Management
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Track payments and manage penalties for lease agreements
          </p>

          <div className="grid grid-cols-4 gap-4">
            <StatCard title="Total Lease Amount" value="₹125.5 Lakhs"  />
            <StatCard title="Collected Amount" value="₹98.2 Lakhs"  />
            <StatCard title="Pending Amount" value="₹12.5 Lakhs" />
            <StatCard title="Overdue Payments" value="₹14.8 Lakhs"/>
          </div>

          <PaymentTable />
          <PenaltyTable />
        </main>
      </div>
    </div>

        
      </div>
    </div>
  );
}


