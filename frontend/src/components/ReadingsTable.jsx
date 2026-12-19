import { getSlotLabel } from '../utils/readings.js'

function ReadingsTable({
    readings,
    onEdit,
    onDelete,
    disabled
}) {
    return (
        <section className="bg-white rounded-xl shadow-sm p-6">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                    Reading History
                </h2>

                <span className="text-sm text-slate-500">
                    {readings.length} readings
                </span>
            </div>

            {readings.length === 0 ? (
                <div className="text-center py-12">

                    <p className="text-4xl mb-4">📋</p>

                    <h3 className="font-semibold text-slate-700">
                        No readings recorded yet
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                        Add your first glucose reading using the form above.
                    </p>

                </div>
            ) : (
                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-slate-50 text-slate-600">
                            <tr>
                                <th className="p-4">Date</th>
                                <th className="p-4">Time Slot</th>
                                <th className="p-4">Value (mg/dl)</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {readings.map(reading => (
                                <tr
                                    key={reading.id}
                                    className="hover:bg-slate-50"
                                >
                                    <td className="p-4 whitespace-nowrap">
                                        {reading.reading_date}
                                    </td>

                                    <td className="p-4 whitespace-nowrap">
                                        {getSlotLabel(reading.time_slot)}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {reading.glucose_value}
                                    </td>

                                    <td className="p-4">

                                        <div className="flex gap-3">

                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => onEdit(reading)}
                                                className="text-teal-600 hover:underline disabled:opacity-50 cursor-pointer"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => onDelete(reading)}
                                                className="text-red-600 hover:underline disabled:opacity-50 cursor-pointer"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>
                                </tr>
                            ))}

                        </tbody>

                    </table>
                </div>
            )}

        </section>
    )
}

export default ReadingsTable