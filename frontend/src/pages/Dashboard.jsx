import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth.js'

import ReadingForm from '../components/ReadingForm.jsx'
import ReadingsTable from '../components/ReadingsTable.jsx'

import {
    getReadings,
    createReading,
    updateReading,
    deleteReading
} from '../services/readings.service.js'

import { TIME_SLOTS } from '../utils/readings.js'

function Dashboard() {
    const { user } = useAuth()

    const [readings, setReadings] = useState([])
    const [editingReading, setEditingReading] = useState(null)

    const [loading, setLoading] = useState(true)
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    // Fetch readings when the Dashboard opens
    useEffect(() => {
        let active = true

        async function loadReadings() {
            try {
                const data = await getReadings()

                if (active) {
                    setReadings(data.readings)
                }

            } catch (error) {
                if (active) {
                    setError(error.message)
                }

            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        loadReadings()

        return () => {
            active = false
        }
    }, [])

    // Create or update reading
    async function handleSubmit(readingData) {
        setMessage('')
        setError('')
        setBusy(true)

        try {
            if (editingReading) {
                const data = await updateReading(
                    editingReading.id,
                    readingData
                )

                setReadings(previous =>
                    previous.map(reading =>
                        reading.id === data.reading.id
                            ? data.reading
                            : reading
                    )
                )

                setEditingReading(null)
                setMessage(data.message)

            } else {
                const data = await createReading(readingData)

                setReadings(previous => [
                    ...previous,
                    data.reading
                ])

                setMessage(data.message)
            }

        } finally {
            setBusy(false)
        }
    }

    // Edit reading
    function handleEdit(reading) {
        setEditingReading(reading)
        setMessage('')
        setError('')

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    // Cancel editing
    function handleCancel() {
        setEditingReading(null)
    }

    // Delete reading
    async function handleDelete(reading) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this reading?'
        )

        if (!confirmed) {
            return
        }

        setError('')
        setMessage('')
        setBusy(true)

        try {
            const data = await deleteReading(reading.id)

            setReadings(previous =>
                previous.filter(item => item.id !== reading.id)
            )

            if (editingReading?.id === reading.id) {
                setEditingReading(null)
            }

            setMessage(data.message)

        } catch (error) {
            setError(error.message)

        } finally {
            setBusy(false)
        }
    }

    // Sort newest dates first, then daily slot order
    const sortedReadings = [...readings].sort((a, b) => {
        const dateComparison =
            b.reading_date.localeCompare(a.reading_date)

        if (dateComparison !== 0) {
            return dateComparison
        }

        return (
            TIME_SLOTS.findIndex(slot => slot.value === a.time_slot) -
            TIME_SLOTS.findIndex(slot => slot.value === b.time_slot)
        )
    })

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-teal-50 p-6">

            <div className="max-w-6xl mx-auto space-y-6">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Welcome, {user?.name}!
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Manage and track your blood glucose readings.
                    </p>
                </div>

                {message && (
                    <div
                        role="status"
                        className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg"
                    >
                        {message}
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg"
                    >
                        {error}
                    </div>
                )}

                <ReadingForm
                    key={editingReading?.id ?? 'new-reading'}
                    reading={editingReading}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                    disabled={busy || loading}
                />

                {loading ? (
                    <div className="bg-white rounded-xl p-8 text-center text-slate-500">
                        Loading your readings...
                    </div>
                ) : (
                    <ReadingsTable
                        readings={sortedReadings}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        disabled={busy}
                    />
                )}

            </div>
        </main>
    )
}

export default Dashboard