export const TIME_SLOTS = [
    'morning',
    'after_breakfast',
    'after_lunch',
    'after_dinner'
]

export function validateReading(body) {
    const {
        reading_date,
        time_slot,
        glucose_value
    } = body ?? {}

    // Glucose value is required
    if (
        glucose_value === undefined ||
        glucose_value === null ||
        glucose_value === ''
    ) {
        return 'Please enter a glucose value.'
    }

    // Whole number between 40 and 600
    if (
        !Number.isInteger(glucose_value) ||
        glucose_value < 40 ||
        glucose_value > 600
    ) {
        return 'Value must be a whole number between 40 and 600 mg/dl.'
    }

    // Validate time slot
    if (!TIME_SLOTS.includes(time_slot)) {
        return 'Please select a valid time slot.'
    }

    // Validate date format
    if (
        typeof reading_date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(reading_date)
    ) {
        return 'Please enter a valid date.'
    }

    const date = new Date(`${reading_date}T00:00:00Z`)

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== reading_date ||
        reading_date.startsWith('0000')
    ) {
        return 'Please enter a valid date.'
    }

    // Get today's date using the Indian timezone
    const today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date())

    if (reading_date > today) {
        return 'Date cannot be in the future.'
    }

    return null
}