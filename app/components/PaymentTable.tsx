export default function PaymentTable() {
  return (
    <div className="bg-white rounded-lg p-4 mt-6">
      <h3 className="font-semibold mb-3">Payment Records</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-3 px-2">Lease ID</th>
            <th>Plot ID</th>
            <th>Lessee Name</th>
            <th>Amount Due</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Payment Mode</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t mt-2">
            <td className="py-3 px-2">LSE-2024-001</td>
            <td>PLT-2024-001</td>
            <td>Rajesh Kumar</td>
            <td>₹50,000</td>
            <td>2024-12-15</td>
            <td>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                Paid
              </span>
            </td>
            <td>NEFT</td>
            <td>👁</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
