import StatusBadge from "./StatusBadge";
import { Pencil, Trash2 } from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
};

export default function UserRow({ user }: { user: User }) {
  return (
    <tr className="border-t border-gray-200 hover:bg-gray-50">
      {/* Name */}
      <td className="py-4 px-4">
        <div className="font-medium text-gray-900">{user.name}</div>
        <div className="text-sm text-gray-500">{user.email}</div>
      </td>

      {/* Email */}
      <td className="px-4 py-4 text-gray-700">{user.email}</td>

      {/* Role */}
      <td className="px-4 py-4 text-gray-700">{user.role}</td>

      {/* Status */}
      <td className="px-4 py-4">
        <StatusBadge status={user.status} />
      </td>

      {/* Action */}
      {/* <td className="px-4 py-4 text-center">
        <div className="flex justify-center gap-2">
          <button
            title="Edit User"
            className="bg-yellow-300 hover:bg-yellow-400 text-yellow-700 p-2 rounded-md transition"
          >
            ✏
          </button>

          <button
            title="Delete User"
            className="bg-red-500 hover:bg-red-600 text-red-900 p-2 rounded-md transition"
          >
            🗑
          </button>
        </div>
      </td> */}
      <td className="px-4 py-4 text-center">
        <div className="flex justify-center gap-2">
          <button
            title="Edit User"
            className="bg-yellow-300 hover:bg-yellow-400 text-yellow-800 p-2 rounded-md transition"
          >
            <Pencil size={16} />
          </button>

          <button
            title="Delete User"
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
