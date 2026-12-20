import { useEffect, useState } from 'react'
import { getReport } from '../services/reports.service'

const reportTypes = [
    { value: 'daily', label: 'Daily' },
    { value: 'month-to-date', label: 'Month-to-date' },
    { value: 'monthly', label: 'Monthly' }
]

const slotLabels = {
    morning: 'Morning (fasting)',
    after_breakfast: 'After breakfast',
    after_lunch: 'After lunch',
    after_dinner: 'After dinner'
}

// Get today's date in the user's local timezone
function getToday() {
    const now = new Date()

    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

function StatCard({ title, value, unit }) {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            <p className="text-3xl font-bold text-teal-600 mt-3">
                {value ?? '—'}
            </p>

            <p className="text-sm text-slate-400 mt-1">
                {unit}
            </p>

        </div>
    )
}

function Reports() {
    const [date, setDate] = useState(getToday)
    const [type, setType] = useState('daily')
    const [result, setResult] = useState(null)

    useEffect(() => {
        if (!date) return

        const controller = new AbortController()

        async function loadReport() {
            try {
                const data = await getReport(
                    type,
                    date,
                    controller.signal
                )

                if (!controller.signal.aborted) {
                    setResult({ data, error: '' })
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult({
                        data: null,
                        error: error.message
                    })
                }
            }
        }

        loadReport()

        return () => controller.abort()

    }, [date, type])

    const report = result?.data
    const error = result?.error
    const loading = Boolean(date) && result === null

    function handleDateChange(event) {
        setResult(null)
        setDate(event.target.value)
    }

    function handleTypeChange(value) {
        if (value === type) return

        setResult(null)
        setType(value)
    }

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-slate-50">

            <div className="max-w-6xl mx-auto px-4 py-10">

                {/* Page heading */}
                <h1 className="text-3xl font-bold text-slate-900">
                    Glucose Reports
                </h1>

                <p className="text-slate-500 mt-2 mb-8">
                    View your daily and monthly glucose statistics.
                </p>

                {/* Report filters */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

                    <label
                        htmlFor="reportDate"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Select Date
                    </label>

                    <input
                        id="reportDate"
                        type="date"
                        value={date}
                        max={getToday()}
                        onChange={handleDateChange}
                        className="border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <div className="flex flex-wrap gap-3 mt-5">

                        {reportTypes.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => handleTypeChange(item.value)}
                                aria-pressed={type === item.value}
                                className={`px-5 py-3 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${type === item.value
                                        ? 'bg-teal-600 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-teal-50'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}

                    </div>

                </div>

                {/* Missing date */}
                {!date && (
                    <p className="text-slate-500 text-center py-8">
                        Please select a date.
                    </p>
                )}

                {/* Loading state */}
                {loading && (
                    <p role="status" className="text-center text-slate-500 py-10">
                        Loading report...
                    </p>
                )}

                {/* Error state */}
                {error && (
                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl"
                    >
                        {error}
                    </div>
                )}

                {report && (
                    <>
                        {/* Report period */}
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold text-slate-900">
                                Report Summary
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                {report.startDate === report.endDate
                                    ? report.startDate
                                    : `${report.startDate} to ${report.endDate}`}
                            </p>
                        </div>

                        {/* Empty report */}
                        {report.count === 0 ? (
                            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">

                                <h3 className="text-xl font-semibold text-slate-800">
                                    No readings found
                                </h3>

                                <p className="text-slate-500 mt-2">
                                    There are no glucose readings for this period.
                                    Try selecting a different date.
                                </p>

                            </div>
                        ) : (
                            <>
                                {/* Statistics */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                                    <StatCard
                                        title="Highest Reading"
                                        value={report.highest}
                                        unit="mg/dl"
                                    />

                                    <StatCard
                                        title="Lowest Reading"
                                        value={report.lowest}
                                        unit="mg/dl"
                                    />

                                    <StatCard
                                        title="Average Reading"
                                        value={report.average == null
                                            ? null
                                            : Number(report.average).toFixed(1)}
                                        unit="mg/dl"
                                    />

                                    <StatCard
                                        title="Total Readings"
                                        value={report.count}
                                        unit="readings"
                                    />

                                </div>

                                {/* Daily readings table */}
                                {type === 'daily' && (
                                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                                        <h2 className="text-xl font-semibold text-slate-900 p-6">
                                            Daily Readings
                                        </h2>

                                        <div className="overflow-x-auto">

                                            <table className="w-full text-left">

                                                <thead className="bg-slate-50 text-slate-600 text-sm">
                                                    <tr>
                                                        <th className="px-6 py-4">
                                                            Time Slot
                                                        </th>

                                                        <th className="px-6 py-4">
                                                            Glucose Value
                                                        </th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {(report.readings ?? []).map((reading) => (
                                                        <tr
                                                            key={reading.id}
                                                            className="border-t border-slate-100 hover:bg-slate-50"
                                                        >
                                                            <td className="px-6 py-4 text-slate-700">
                                                                {slotLabels[reading.slot] ?? reading.slot}
                                                            </td>

                                                            <td className="px-6 py-4 font-semibold text-teal-600">
                                                                {reading.value} mg/dl
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>

                                            </table>

                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}

            </div>

        </main>
    )
}

export default Reports