interface Plot {
  number: string
  size: string
  status?: "Available" | "Occupied" | "Maintenance"
}

interface EditPlotPanelProps {
  plot: Plot
  onClose: () => void
}

export default function EditPlotPanel({
  plot,
  onClose,
}: EditPlotPanelProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-end">
      <div className="w-96 bg-white p-6">
        <h2 className="text-lg font-semibold mb-4">Edit Plot</h2>

        <label className="block mb-2">Plot Number</label>
        <input className="input" defaultValue={plot.number} />

        <label className="block mt-4 mb-2">Dimensions</label>
        <input className="input" defaultValue={plot.size} />

        <label className="block mt-4 mb-2">Status</label>
        <select className="input" defaultValue={plot.status ?? "Available"}>
          <option>Available</option>
          <option>Occupied</option>
          <option>Maintenance</option>
        </select>

        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose}>Cancel</button>
          <button className="btn-primary">Save</button>
        </div>
      </div>
    </div>
  )
}

