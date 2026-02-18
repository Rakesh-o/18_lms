"use client";
export default function PenaltyTable() {
  return (
    <div className="bg-white rounded-lg p-4 mt-6">
      <h3 className="font-semibold mb-3">Pending Penalties</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500 text-left">
            <th className="py-3 px-2">Lease ID</th>
            <th>Plot ID</th>
            <th>Lessee Name</th>
            <th>Delay (Days)</th>
            <th>Penalty Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="py-3 px-2">LSE-2023-045</td>
            <td>PLT-2023-045</td>
            <td>Deepak Mehta</td>
            <td className="text-red-600">52</td>
            <td className="text-red-600">₹3,120</td>
            <td>
              <span className="bg-yellow-100 px-2 py-1 rounded text-xs">
                Pending
              </span>
            </td>
            <td className="space-x-2">
              <button className="bg-green-600 text-white px-2 py-1 rounded text-xs">
                Collect
              </button>
              <button className="bg-gray-300 px-2 py-1 rounded text-xs">
                Waive
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
