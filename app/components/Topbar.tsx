// export default function Topbar() {
//   return (
//     <header className="bg-white shadow px-6 py-3 flex justify-between">
//       <div>
//         <h1 className="text-l font-semibold">
//           Government of Arunachal Pradesh
//         </h1>
//         <p className="text-sm text-gray-500">Lease Management System</p>
//       </div>
//       <div className="flex">
//         <span className="p-5 flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
//         AU
//       </span>
//       <span className="text-sm font-semibold text-gray-500 mt-3 ml-2">Admin User</span> 
//       </div>
//     </header>
//   );
// }
"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  LogOut,
} from "lucide-react";
export default function Topbar() {
  const [open, setOpen] = useState(false);

  // 👇 Tell TS this ref points to a HTMLDivElement
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <header className="bg-white shadow px-6 py-2.5 flex justify-between">
      <div>
        <h1 className="text-lg font-semibold">
          Government of Arunachal Pradesh
        </h1>
        <p className="text-sm text-gray-500">Lease Management System</p>
      </div>

      <div className="relative" ref={dropdownRef}>
        <div
          className="flex items-center cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
            AU
          </span>
          <span className="text-sm font-semibold text-gray-500 ml-2">
            Admin User
          </span>
        </div>

        {open && (
          <div className="absolute  mt-2 w-32 bg-gray-200 border border-gray-300 rounded-md shadow-lg">
            {/* <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button> */}
            <Link
                      href="/"
                      className="flex items-center gap-3 px-4 py-2  rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 " />
                      Logout
                    </Link>
          </div>
        )}
      </div>
    </header>
  );
}
