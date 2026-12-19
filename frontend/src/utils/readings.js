export const TIME_SLOTS = [
    {
        value: 'morning',
        label: 'Morning (fasting)'
    },
    {
        value: 'after_breakfast',
        label: 'After breakfast'
    },
    {
        value: 'after_lunch',
        label: 'After lunch'
    },
    {
        value: 'after_dinner',
        label: 'After dinner'
    }
]

export function getToday() {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date())

    const year = parts.find(p => p.type === 'year').value
    const month = parts.find(p => p.type === 'month').value
    const day = parts.find(p => p.type === 'day').value

    return `${year}-${month}-${day}`
}

export function getSlotLabel(slot) {
    return TIME_SLOTS.find(
        item => item.value === slot
    )?.label || slot
}