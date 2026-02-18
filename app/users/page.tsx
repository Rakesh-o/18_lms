// import Link from "next/link";
// import Sidebar from "../components/Sidebar";
// import Topbar from "../components/Topbar";
// import StatCard from "../components/StatCard";

// // const modules = [
// //   { title: "Plot Management", route: "/plots" },
// //   { title: "Lease Records", route: "/leases" },
// //   { title: "Payments", route: "/payments" },
// //   { title: "Penalties", route: "/penalties" },
// //   { title: "Reports", route: "/reports" },
// //   { title: "Users & Roles", route: "/users" },
// //   { title: "Settings", route: "/settings" },
// // ];

// export default function DashboardPage() {
//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="flex min-h-screen bg-gray-100">
//         <Sidebar />
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 ml-60">
//         <Topbar />

//         {/* Background */}
//         {/* <div className="absolute inset-0 bg-[url('/map-bg.jpg')] bg-cover bg-center bg-fixed">
//           <div className="absolute inset-0 bg-black/20"></div>
//         </div> */}

//         {/* Page Content */}
//         <main className="relative z-10 flex-1 p-6 overflow-auto">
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

//           {/* Modules
//           <h2 className="text-xl font-semibold mb-4 text-white">Modules</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             {modules.map((module) => (
//               <Link
//                 key={module.route}
//                 href={module.route}
//                 className="bg-white/80 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition text-slate-900"
//               >
//                 <h3 className="text-lg font-semibold">{module.title}</h3>
//                 <p className="text-sm mt-2">Open {module.title}</p>
//               </Link>
//             ))}
//           </div> */}

//           {/* Lease Holder Details */}
//           <div className="bg-white/80 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg text-slate-900 mb-8">
//             <h2 className="text-xl font-semibold mb-4">Lease Holder Details</h2>

//             <div className="overflow-x-auto">
//               <table className="w-full border border-slate-300 text-sm">
//                 <thead className="bg-slate-200">
//                   <tr>
//                     <th className="border p-2">Sl No</th>
//                     <th className="border p-2">Lessee Name</th>
//                     <th className="border p-2">Address</th>
//                     <th className="border p-2">Mobile No</th>
//                     <th className="border p-2">Property No</th>
//                     <th className="border p-2">Lease Amount (₹)</th>
//                     <th className="border p-2">Start Year</th>
//                     <th className="border p-2">End Year</th>
//                     <th className="border p-2">Status</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   <tr>
//                     <td className="border p-2 text-center">1</td>
//                     <td className="border p-2">Ramesh Kumar</td>
//                     <td className="border p-2">
//                       H.No 12-4, Gandhi Nagar, Hyderabad
//                     </td>
//                     <td className="border p-2">9876543210</td>
//                     <td className="border p-2">Plot-45 / Shop-3</td>
//                     <td className="border p-2 text-right">25,000</td>
//                     <td className="border p-2 text-center">2021</td>
//                     <td className="border p-2 text-center">2026</td>
//                     <td className="border p-2 text-center text-green-700 font-semibold">
//                       Active
//                     </td>
//                   </tr>

//                   <tr>
//                     <td className="border p-2 text-center">2</td>
//                     <td className="border p-2">Sita Devi</td>
//                     <td className="border p-2">
//                       Ward No 6, MG Road, Vijayawada
//                     </td>
//                     <td className="border p-2">9123456789</td>
//                     <td className="border p-2">Plot-12</td>
//                     <td className="border p-2 text-right">18,000</td>
//                     <td className="border p-2 text-center">2018</td>
//                     <td className="border p-2 text-center">2023</td>
//                     <td className="border p-2 text-center text-red-700 font-semibold">
//                       Expired
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Recent Activities */}
//           <div className="bg-white/80 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg text-slate-900">
//             <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>
//             <p className="text-sm">
//               Lease renewals, payments, and penalties will appear here.
//             </p>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }
"use client";
// import Header from "@/components/Header"
import UserTable from "../components/UserTable"
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
export default function UsersPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-60">
        <Topbar />
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* <Header /> */}
        <UserTable />
      </div>
    </div>
    </div>
    </div>
  )
}

