export default function RecentActivityTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-4">
        Recent Activity
      </h3>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-gray-600">
            <th className="text-left py-2">Date</th>
            <th className="text-left">Activity</th>
            <th className="text-right">Amount</th>
          </tr>
        </thead>

        <tbody className="text-gray-700">
          <tr className="border-b">
            <td className="py-2">Apr 30, 2024</td>
            <td>Late Fee</td>
            <td className="text-right">₹750</td>
          </tr>

          <tr className="border-b">
            <td className="py-2">Apr 30, 2024</td>
            <td>Penalty Fee</td>
            <td className="text-right">₹2,000</td>
          </tr>

          <tr>
            <td className="py-2">Apr 28, 2024</td>
            <td>Lease Payment</td>
            <td className="text-right">₹15,000</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
