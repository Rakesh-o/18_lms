// import Sidebar from "../components/Sidebar";
// import Topbar from "../components/Topbar";
// import StatCard from "../components/StatCard";
// import Link from "next/link";
// const modules = [
//   { title: "Plot Management", route: "/plots" },
//   { title: "Lease Records", route: "/lease-records" },
//   { title: "Payments & Penalties", route: "/payments" },
//   // { title: "Penalties", route: "/penalties" },
//   // { title: "Reports", route: "/reports" },
//   // { title: "Users & Roles", route: "/users" },
//   // { title: "Settings", route: "/settings" },
// ];
// export default function DashboardPage() {
//   return (
// <div className="flex min-h-screen bg-gray-100">
//   <Sidebar />

//   <div className="flex-1 ml-60">
//     <Topbar />

//         <main className="p-6">
//           <h1 className="text-2xl font-semibold mb-6">
//             Lease Management Dashboard
//           </h1>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
//             <StatCard title="Total Buildings" value="10" />
//             <StatCard title="Total Shops" value="120" />
//             <StatCard title="Active Leases" value="95" />
//             <StatCard title="Expired Leases" value="25" />
//           </div>
// {/* Module Navigation Cards */}
//           <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             {modules.map((module) => (
//               <Link
//                 key={module.route}
//                 href={module.route}
//                 className="bg-white/80 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition"
//               >
//                 <h3 className="text-lg font-semibold text-blue-500">{module.title}</h3>
//                 <p className="text-sm mt-2 text-gray-500">Open {module.title}</p>
//               </Link>
//             ))}
//           </div>
//           {/* Table Placeholder */}
//           <div className="bg-white rounded shadow p-4">
//             <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>
//             <p className="text-gray-500 text-sm">...</p>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

import StatCard from "../components/StatCard";
import LeaseTrendChart from "../components/LeaseTrendChart";
import PlotStatusPie from "../components/PlotStatusPie";
import RecentActivity from "../components/RecentActivity";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Link from "next/link";
const modules = [
  { title: "Plot Management", route: "/plots" },
  { title: "Lease Records", route: "/lease-records" },
  { title: "Payments & Penalties", route: "/payments" },
  // { title: "Penalties", route: "/penalties" },
  // { title: "Reports", route: "/reports" },
  // { title: "Users & Roles", route: "/users" },
  // { title: "Settings", route: "/settings" },
];
export default function DashboardPage() {
  return (
    <div className=" flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-60">
        <Topbar />
        <div className="max-w-7xl mx-auto space-y-6 p-6">
          <h1 className="text-2xl font-semibold mb-6">
            Lease Management Dashboard
          </h1>
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard title="Total Plots" value="320" />
            <StatCard title="Active Leases" value="234" />
            <StatCard title="Pending Payments" value="₹12.5 Lakhs" />
            <StatCard title="Overdue Leases" value="18" />
          </div>
          {/* // Module Navigation Cards */}
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {modules.map((module) => (
              <Link
                key={module.route}
                href={module.route}
                className="bg-white/80 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition"
              >
                <h3 className="text-lg font-semibold text-blue-500">
                  {module.title}
                </h3>
                <p className="text-sm mt-2 text-gray-500">
                  Open {module.title}
                </p>
              </Link>
            ))}
          </div>
          {/* Charts */}
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Lease Trends (Last 6 Months)
              </h3>
              <LeaseTrendChart />
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">
                Plot Status Distribution
              </h3>

              <div className="flex items-center justify-center flex-1">
                <PlotStatusPie />
              </div>
            </div>
          </div>

          {/* Activity */}
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
