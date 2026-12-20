import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateReading } from '../src/validators/readings.validator.js'

const validReading = {
    reading_date: '2026-01-01',
    time_slot: 'morning',
    glucose_value: 110
}

const cases = [
    ['Valid reading', {}, null],

    ['Missing value', { glucose_value: undefined },
        'Please enter a glucose value.'],

    ['Below minimum', { glucose_value: 39 },
        'Value must be a whole number between 40 and 600 mg/dl.'],

    ['Above maximum', { glucose_value: 601 },
        'Value must be a whole number between 40 and 600 mg/dl.'],

    ['Decimal value', { glucose_value: 120.5 },
        'Value must be a whole number between 40 and 600 mg/dl.'],

    ['Minimum value', { glucose_value: 40 }, null],

    ['Maximum value', { glucose_value: 600 }, null],

    ['Invalid time slot', { time_slot: 'midnight' },
        'Please select a valid time slot.'],

    ['Invalid date', { reading_date: '2026-02-30' },
        'Please enter a valid date.'],

    ['Future date', { reading_date: '9999-01-01' },
        'Date cannot be in the future.']
]

for (const [name, changes, expected] of cases) {
    test(name, () => {
        const result = validateReading({
            ...validReading,
            ...changes
        })

        assert.equal(result, expected)
    })
}