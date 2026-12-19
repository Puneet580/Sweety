import { useState } from 'react'
import { TIME_SLOTS, getToday } from '../utils/readings.js'

function ReadingForm({
    reading,
    onSubmit,
    onCancel,
    disabled
}) {
    const [formData, setFormData] = useState({
        reading_date: reading?.reading_date || getToday(),
        time_slot: reading?.time_slot || 'morning',
        glucose_value: reading?.glucose_value ?? ''
    })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const isEditing = Boolean(reading)

    function handleChange(event) {
        const { name, value } = event.target

        setFormData(previous => ({
            ...previous,
            [name]: value
        }))

        setError('')
    }

    async function handleSubmit(event) {
        event.preventDefault()

        setError('')

        if (formData.glucose_value === '') {
            setError('Please enter a glucose value.')
            return
        }

        const glucoseValue = Number(formData.glucose_value)

        if (
            !Number.isInteger(glucoseValue) ||
            glucoseValue < 40 ||
            glucoseValue > 600
        ) {
            setError(
                'Value must be a whole number between 40 and 600 mg/dl.'
            )
            return
        }

        if (!formData.reading_date) {
            setError('Please enter a valid date.')
            return
        }

        if (formData.reading_date > getToday()) {
            setError('Date cannot be in the future.')
            return
        }

        if (!TIME_SLOTS.some(
            slot => slot.value === formData.time_slot
        )) {
            setError('Please select a valid time slot.')
            return
        }

        try {
            setLoading(true)

            await onSubmit({
                reading_date: formData.reading_date,
                time_slot: formData.time_slot,
                glucose_value: glucoseValue
            })

            if (!isEditing) {
                setFormData(previous => ({
                    ...previous,
                    glucose_value: ''
                }))
            }

        } catch (error) {
            setError(error.message)

        } finally {
            setLoading(false)
        }
    }

    const inputStyle =
        'w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500'

    const labelStyle =
        'block text-sm font-medium text-slate-700 mb-2'

    return (
        <section className="bg-white rounded-xl shadow-sm p-6">

            <h2 className="text-xl font-semibold mb-6">
                {isEditing
                    ? 'Edit Reading'
                    : 'Add New Reading'}
            </h2>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
            >
                <fieldset
                    disabled={loading || disabled}
                    className="space-y-5"
                >

                    <div className="grid sm:grid-cols-2 gap-4">

                        <div>
                            <label
                                htmlFor="reading_date"
                                className={labelStyle}
                            >
                                Reading Date
                            </label>

                            <input
                                type="date"
                                id="reading_date"
                                name="reading_date"
                                value={formData.reading_date}
                                onChange={handleChange}
                                max={getToday()}
                                className={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="time_slot"
                                className={labelStyle}
                            >
                                Time Slot
                            </label>

                            <select
                                id="time_slot"
                                name="time_slot"
                                value={formData.time_slot}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            >
                                {TIME_SLOTS.map(slot => (
                                    <option
                                        key={slot.value}
                                        value={slot.value}
                                    >
                                        {slot.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    <div>
                        <label
                            htmlFor="glucose_value"
                            className={labelStyle}
                        >
                            Glucose Value (mg/dl)
                        </label>

                        <input
                            type="number"
                            id="glucose_value"
                            name="glucose_value"
                            value={formData.glucose_value}
                            onChange={handleChange}
                            placeholder="Enter glucose value"
                            min={40}
                            max={600}
                            step={1}
                            className={inputStyle}
                            required
                        />

                        <p className="text-xs text-slate-500 mt-2">
                            Enter a whole number between 40 and 600.
                        </p>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm"
                        >
                            {error}
                        </div>
                    )}

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50 cursor-pointer"
                        >
                            {loading
                                ? 'Saving...'
                                : isEditing
                                    ? 'Update Reading'
                                    : 'Save Reading'}
                        </button>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={onCancel}
                                className="border border-slate-300 px-5 rounded-lg hover:bg-slate-100 cursor-pointer"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </fieldset>
            </form>
        </section>
    )
}

export default ReadingForm