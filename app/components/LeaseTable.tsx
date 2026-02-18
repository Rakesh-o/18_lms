interface Lease {
  leaseId: string
  plotId: string
  name: string
  start: string
  end: string
  status: "Active" | "Expiring Soon" | "Terminated"
}

interface LeaseTableProps {
  leases: Lease[]
}

export default function LeaseTable({ leases }: LeaseTableProps) {
  return (
    <table className="w-full text-sm border">
      <thead className="bg-slate-100 text-slate-600">
        <tr>
          <th className="px-4 py-3 text-left">Lease ID</th>
          <th className="px-4 py-3 text-left">Plot ID</th>
          <th className="px-4 py-3 text-left">Lessee Name</th>
          <th className="px-4 py-3 text-left">Start Date</th>
          <th className="px-4 py-3 text-left">End Date</th>
          <th className="px-4 py-3 text-center">Status</th>
          <th className="px-4 py-3 text-center">Action</th>
        </tr>
      </thead>

      <tbody className="bg-white">
        {leases.map((l) => (
          <tr key={l.leaseId} className="border-t hover:bg-slate-50">
            <td className="px-4 py-3 text-amber-600 font-medium">{l.leaseId}</td>
            <td className="px-4 py-3">{l.plotId}</td>
            <td className="px-4 py-3 text-slate-700">{l.name}</td>
            <td className="px-4 py-3">{l.start}</td>
            <td className="px-4 py-3">{l.end}</td>
            <td className="px-4 py-3 text-center">
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  l.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : l.status === "Expiring Soon"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {l.status}
              </span>
            </td>
            <td className="px-4 py-3 text-center">
              <button className="px-3 py-1 text-xs bg-yellow-400 hover:bg-yellow-500 rounded">
                Edit
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
