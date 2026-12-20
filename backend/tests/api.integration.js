import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

const API_URL = 'http://localhost:8000/api'

async function request(
    endpoint,
    method = 'GET',
    body = null,
    token = null
) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token && {
                Authorization: `Bearer ${token}`
            })
        },
        ...(body !== null && {
            body: JSON.stringify(body)
        })
    })

    return {
        status: response.status,
        data: await response.json()
    }
}

async function createUser() {
    const credentials = {
        name: 'Integration Test User',
        email: `test-${randomUUID()}@example.com`,
        password: 'TestPassword123!'
    }

    const signup = await request(
        '/auth/signup',
        'POST',
        credentials
    )

    assert.equal(signup.status, 201)

    const login = await request('/auth/login', 'POST', {
        email: credentials.email,
        password: credentials.password
    })

    assert.equal(login.status, 200)
    assert.ok(login.data.token)

    return {
        token: login.data.token,
        email: credentials.email
    }
}

test('Sweety API integration tests', async (t) => {
    const userA = await createUser()
    const userB = await createUser()

    // Clean up readings belonging only to these test accounts
    t.after(async () => {
        for (const user of [userA, userB]) {
            const result = await request(
                '/readings', 'GET', null, user.token
            )

            assert.equal(result.status, 200)

            for (const reading of result.data.readings) {
                const deleted = await request(
                    `/readings/${reading.id}`,
                    'DELETE',
                    null,
                    user.token
                )

                assert.equal(deleted.status, 200)
            }
        }
    })

    await t.test('Reject incorrect password', async () => {
        const result = await request('/auth/login', 'POST', {
            email: userA.email,
            password: 'WrongPassword123'
        })

        assert.equal(result.status, 401)
    })

    await t.test('Reject unauthenticated requests', async () => {
        const result = await request('/readings')

        assert.equal(result.status, 401)
    })

    const reading = {
        reading_date: '2020-10-15',
        time_slot: 'morning',
        glucose_value: 110
    }

    const created = await request(
        '/readings', 'POST', reading, userA.token
    )

    assert.equal(created.status, 201)

    const readingId = created.data.reading.id

    await t.test('Reject duplicate time slot', async () => {
        const result = await request(
            '/readings', 'POST', reading, userA.token
        )

        assert.equal(result.status, 409)
    })

    await t.test('Update reading', async () => {
        const result = await request(
            `/readings/${readingId}`,
            'PUT',
            {
                ...reading,
                glucose_value: 120
            },
            userA.token
        )

        assert.equal(result.status, 200)
        assert.equal(result.data.reading.glucose_value, 120)
    })

    await t.test('Prevent access by another user', async () => {
        const result = await request(
            `/readings/${readingId}`,
            'GET',
            null,
            userB.token
        )

        assert.equal(result.status, 404)
    })

    await t.test('Prevent modification by another user', async () => {
        const result = await request(
            `/readings/${readingId}`,
            'PUT',
            reading,
            userB.token
        )

        assert.equal(result.status, 404)
    })

    await t.test('Prevent deletion by another user', async () => {
        const result = await request(
            `/readings/${readingId}`,
            'DELETE',
            null,
            userB.token
        )

        assert.equal(result.status, 404)
    })

    await t.test('Enforce maximum four readings per day', async () => {
        for (const slot of [
            'after_breakfast',
            'after_lunch',
            'after_dinner'
        ]) {
            const result = await request(
                '/readings',
                'POST',
                {
                    ...reading,
                    time_slot: slot,
                    glucose_value: 140
                },
                userA.token
            )

            assert.equal(result.status, 201)
        }

        const result = await request(
            '/readings', 'POST', reading, userA.token
        )

        assert.equal(result.status, 409)
        assert.equal(
            result.data.message,
            'You can add only 4 readings per day.'
        )
    })

    await t.test('Calculate daily report correctly', async () => {
        const result = await request(
            '/reports/daily?date=2020-10-15',
            'GET',
            null,
            userA.token
        )

        assert.equal(result.status, 200)
        assert.equal(result.data.highest, 140)
        assert.equal(result.data.lowest, 120)
        assert.equal(result.data.average, 135)
        assert.equal(result.data.count, 4)
        assert.equal(result.data.readings.length, 4)
    })

    await t.test('Calculate month-to-date range', async () => {
        const result = await request(
            '/reports/month-to-date?date=2020-10-15',
            'GET',
            null,
            userA.token
        )

        assert.equal(result.status, 200)
        assert.equal(result.data.startDate, '2020-10-01')
        assert.equal(result.data.endDate, '2020-10-15')
        assert.equal(result.data.count, 4)
    })

    await t.test('Calculate previous month range', async () => {
        const result = await request(
            '/reports/monthly?date=2020-10-15',
            'GET',
            null,
            userA.token
        )

        assert.equal(result.status, 200)
        assert.equal(result.data.startDate, '2020-09-01')
        assert.equal(result.data.endDate, '2020-09-30')
        assert.equal(result.data.count, 0)
    })

    await t.test('Isolate reports between users', async () => {
        const result = await request(
            '/reports/daily?date=2020-10-15',
            'GET',
            null,
            userB.token
        )

        assert.equal(result.status, 200)
        assert.equal(result.data.count, 0)
        assert.equal(result.data.average, null)
        assert.equal(result.data.highest, null)
        assert.equal(result.data.lowest, null)
    })

    await t.test('Delete own reading', async () => {
        const result = await request(
            `/readings/${readingId}`,
            'DELETE',
            null,
            userA.token
        )

        assert.equal(result.status, 200)

        const deletedReading = await request(
            `/readings/${readingId}`,
            'GET',
            null,
            userA.token
        )

        assert.equal(deletedReading.status, 404)
    })
})