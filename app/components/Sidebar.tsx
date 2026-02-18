// "use client";

// import Link from "next/link";

// export default function Sidebar() {
//   return (
//     <aside className="w-60 bg-white shadow min-h-screen">
//       <div className="p-4 text-xl font-bold text-blue-600">
//         LMS
//       </div>

//       <nav>
//         <Link href="/dashboard" className="block px-4 py-2 hover:bg-blue-50">
//           Dashboard
//         </Link>
//         <Link href="#" className="block px-4 py-2 hover:bg-blue-50">
//           Buildings
//         </Link>
//         <Link href="#" className="block px-4 py-2 hover:bg-blue-50">
//           Shops
//         </Link>
//         <Link href="#" className="block px-4 py-2 hover:bg-blue-50">
//           Leases
//         </Link>
//         <Link href="/" className="block px-4 py-2 text-red-600 hover:bg-red-50">
//           Logout
//         </Link>
//       </nav>
//     </aside>
//   );
// }

"use client"; // MUST be the very first line of the file

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  MapPin,
  FileText,
  CreditCard,
  AlertCircle,
  BarChart3,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

interface NavItemProps {
  label: string;
  href: string;
  icon: React.ElementType;
  active?: boolean;
}

function NavItem({ label, href, icon: Icon, active }: NavItemProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition
        ${
          active ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-blue-50"
        }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname(); // Now works safely

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#F8FAFC] border-r border-gray-200 shadow">
      <div className="p-5 text-xl font-bold text-blue-600 border-b border-gray-200 shadow">
        LMS
      </div>

      <nav className="px-2 flex flex-col h-[calc(100%-64px)] justify-between">
        <div className="space-y-1 mt-4">
          <NavItem
            label="Dashboard"
            href="/dashboard"
            icon={LayoutGrid}
            active={pathname === "/dashboard"}
          />
          <NavItem
            label="Plot Management"
            href="/plots"
            icon={MapPin}
            active={pathname === "/plots"}
          />
          <NavItem
            label="Lease Records"
            href="/lease-records"
            icon={FileText}
            active={pathname === "/leases"}
          />
          <NavItem
            label="Payments & Penalties"
            href="/payments"
            icon={CreditCard}
            active={pathname === "/payments"}
          />
          {/* <NavItem
            label="Penalties"
            href="/penalties"
            icon={AlertCircle}
            active={pathname === "/penalties"}
          /> */}
          <NavItem
            label="Reports"
            href="/reports"
            icon={BarChart3}
            active={pathname === "/reports"}
          />
          <NavItem
            label="Users / Roles"
            href="/users"
            icon={Users}
            active={pathname === "/users"}
          />
          <NavItem
            label="Settings"
            href="/settings"
            icon={Settings}
            active={pathname === "/settings"}
          />
        </div>

        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 mb-4"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
      </nav>
    </aside>
  );
}
