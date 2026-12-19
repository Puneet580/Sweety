import pool from '../config/db.js'
import { validateReading } from '../validators/readings.validator.js'

const slotLabels = {
    morning: 'Morning (fasting)',
    after_breakfast: 'After breakfast',
    after_lunch: 'After lunch',
    after_dinner: 'After dinner'
}

function isValidId(id) {
    return /^\d+$/.test(id) &&
        Number(id) > 0 &&
        Number(id) <= 2147483647
}

function serverError(res, error) {
    console.error('Readings error:', error.message)

    return res.status(500).json({
        message: 'Something went wrong. Please try again.'
    })
}

async function handleConflict(req, res, error, readingId = null) {
    if (
        error.code !== '23505' ||
        error.constraint !== 'unique_daily_slot'
    ) {
        return serverError(res, error)
    }

    const { reading_date, time_slot } = req.body

    try {
        const result = await pool.query(
            `SELECT COUNT(*)::int AS total
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             AND ($3::integer IS NULL OR id <> $3)`,
            [req.user.id, reading_date, readingId]
        )

        if (result.rows[0].total >= 4) {
            return res.status(409).json({
                message: 'You can add only 4 readings per day.'
            })
        }

        return res.status(409).json({
            message: `You already have an ${slotLabels[time_slot]} reading for this date.`
        })

    } catch (error) {
        return serverError(res, error)
    }
}
export const createReading = async (req, res) => {
    try {
        const validationError = validateReading(req.body)

        if (validationError) {
            return res.status(400).json({
                message: validationError
            })
        }

        const {
            reading_date,
            time_slot,
            glucose_value
        } = req.body

        const userId = req.user.id

        const result = await pool.query(
            `INSERT INTO readings (
                user_id,
                reading_date,
                time_slot,
                glucose_value
            )
            VALUES ($1, $2, $3, $4)
            RETURNING
                id,
                user_id,
                reading_date::text AS reading_date,
                time_slot,
                glucose_value,
                created_at,
                updated_at`,
            [
                userId,
                reading_date,
                time_slot,
                glucose_value
            ]
        )

        return res.status(201).json({
            message: 'Reading added successfully.',
            reading: result.rows[0]
        })

    } catch (error) {
        return handleConflict(req, res, error)
    }
}

export const getReadings = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `SELECT
                id,
                reading_date::text AS reading_date,
                time_slot,
                glucose_value,
                created_at,
                updated_at
             FROM readings
             WHERE user_id = $1
             ORDER BY reading_date DESC,
                CASE time_slot
                    WHEN 'morning' THEN 1
                    WHEN 'after_breakfast' THEN 2
                    WHEN 'after_lunch' THEN 3
                    WHEN 'after_dinner' THEN 4
                END`,
            [userId]
        )

        return res.status(200).json({
            count: result.rows.length,
            readings: result.rows
        })

    } catch (error) {
        return serverError(res, error)
    }
}

export const getReadingById = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'Invalid reading ID.'
            })
        }

        const result = await pool.query(
            `SELECT
                id,
                reading_date::text AS reading_date,
                time_slot,
                glucose_value,
                created_at,
                updated_at
             FROM readings
             WHERE id = $1 AND user_id = $2`,
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            })
        }

        return res.status(200).json({
            reading: result.rows[0]
        })

    } catch (error) {
        return serverError(res, error)
    }
}

export const updateReading = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'Invalid reading ID.'
            })
        }

        const validationError = validateReading(req.body)

        if (validationError) {
            return res.status(400).json({
                message: validationError
            })
        }

        const {
            reading_date,
            time_slot,
            glucose_value
        } = req.body

        const result = await pool.query(
            `UPDATE readings
             SET
                reading_date = $1,
                time_slot = $2,
                glucose_value = $3,
                updated_at = CURRENT_TIMESTAMP
             WHERE id = $4 AND user_id = $5
             RETURNING
                id,
                reading_date::text AS reading_date,
                time_slot,
                glucose_value,
                created_at,
                updated_at`,
            [
                reading_date,
                time_slot,
                glucose_value,
                id,
                userId
            ]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            })
        }

        return res.status(200).json({
            message: 'Reading updated successfully.',
            reading: result.rows[0]
        })

    } catch (error) {
        return handleConflict(req, res, error, req.params.id)
    }
}

export const deleteReading = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'Invalid reading ID.'
            })
        }

        const result = await pool.query(
            `DELETE FROM readings
             WHERE id = $1 AND user_id = $2
             RETURNING id`,
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            })
        }

        return res.status(200).json({
            message: 'Reading deleted successfully.'
        })

    } catch (error) {
        return serverError(res, error)
    }
}