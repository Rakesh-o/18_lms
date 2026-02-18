export default function RecentActivity() {
  const items = [
    "New lease created for Plot #PLT-2024-156",
    "Payment received for Lease #LSE-2023-089 - ₹50,000",
    "Penalty applied to Lease #LSE-2023-045 - ₹2,500",
    "Lease expired for Plot #PLT-2021-034",
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Recent Activity
      </h3>
      <ul className="space-y-3 text-sm text-gray-800">
        {items.map((item, i) => (
          <li key={i} className="leading-relaxed">
  • {item}
</li>
        ))}
      </ul>
    </div>
  )
}
