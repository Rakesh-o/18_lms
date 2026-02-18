
export default function DateRangeBar() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
      <span className="text-sm text-gray-600">
        Date Range: Apr 1, 2024 – Apr 30, 2024
      </span>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
        Generate Report
      </button>
    </div>
  )
}
