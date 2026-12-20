import bcrypt from 'bcrypt'
import pool from './config/db.js'

const email = 'demo@sweety.example'
const password = 'SweetyDemo2026!'

async function seed() {
    if (process.env.NODE_ENV === 'production') {
        throw new Error('Demo data is for local development only.')
    }
    const client = await pool.connect()
    try {
        await client.query('BEGIN')
        await client.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING`,
            ['Demo User', email, await bcrypt.hash(password, 12)]
        )
        const { rows: [user] } = await client.query(
            'SELECT id, password_hash FROM users WHERE email = $1', [email]
        )
        if (!await bcrypt.compare(password, user.password_hash)) {
            throw new Error('Demo email already in use. Use a fresh development database.')
        }
        // Include the previous month even on the last day of a long month.
        const result = await client.query(
            `WITH dates AS (
                SELECT (now() AT TIME ZONE 'Asia/Kolkata')::date AS today
             )
             INSERT INTO readings (user_id, reading_date, time_slot, glucose_value)
             SELECT $1, today - days_ago, slot, base + (days_ago * 7 + base) % 13
             FROM dates CROSS JOIN generate_series(0, 34) AS days_ago
             CROSS JOIN (VALUES ('morning', 92), ('after_breakfast', 127),
                                ('after_lunch', 136), ('after_dinner', 119)) AS slots(slot, base)
             WHERE days_ago > 0 OR slot <> 'after_dinner'
             ON CONFLICT (user_id, reading_date, time_slot) DO NOTHING`,
            [user.id]
        )
        await client.query('COMMIT')
        console.log(`Added ${result.rowCount} readings for ${email}.`)
    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}

seed().catch(error => {
    console.error(error.message)
    process.exitCode = 1
}).finally(() => pool.end())
