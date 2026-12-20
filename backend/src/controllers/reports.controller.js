import pool from '../config/db.js'

const generateReport = async (req, res, type) => {
    try {
        const userId = req.user.id
        const { date } = req.query

        // Validate the selected date
        if (
            typeof date !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date)
        ) {
            return res.status(400).json({
                message: 'Please provide a valid date (YYYY-MM-DD).'
            })
        }

        const selectedDate = new Date(`${date}T00:00:00Z`)

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate.toISOString().slice(0, 10) !== date ||
            date.startsWith('0000')
        ) {
            return res.status(400).json({
                message: 'Invalid date.'
            })
        }

        // Calculate the report date range
        const rangeResult = await pool.query(
            `
            SELECT
                TO_CHAR(
                    CASE
                        WHEN $2 = 'daily'
                            THEN $1::date
                        WHEN $2 = 'month-to-date'
                            THEN DATE_TRUNC('month', $1::date)
                        ELSE
                            DATE_TRUNC('month', $1::date)
                            - INTERVAL '1 month'
                    END,
                    'YYYY-MM-DD'
                ) AS start_date,

                TO_CHAR(
                    CASE
                        WHEN $2 = 'monthly'
                            THEN DATE_TRUNC('month', $1::date)
                            - INTERVAL '1 day'
                        ELSE $1::date
                    END,
                    'YYYY-MM-DD'
                ) AS end_date
            `,
            [date, type]
        )

        const { start_date, end_date } = rangeResult.rows[0]

        // Fetch report statistics
        const result = await pool.query(
            `
            SELECT
    MAX(glucose_value) AS highest,
    MIN(glucose_value) AS lowest,
    ROUND(AVG(glucose_value), 1) AS average,
    COUNT(*)::int AS count
            FROM readings
            WHERE user_id = $1
                AND reading_date BETWEEN $2::date AND $3::date
            `,
            [userId, start_date, end_date]
        )

        const stats = result.rows[0]

        const report = {
            type,
            startDate: start_date,
            endDate: end_date,
            highest: stats.highest,
            lowest: stats.lowest,
            average: stats.average === null
                ? null
                : Number(stats.average),
            count: stats.count
        }

        // Daily report also includes individual readings
        if (type === 'daily') {
            const readingsResult = await pool.query(
                `
    SELECT
        id,
        time_slot AS slot,
        glucose_value AS value
    FROM readings
    WHERE user_id = $1
        AND reading_date = $2::date
    ORDER BY CASE time_slot
        WHEN 'morning' THEN 1
        WHEN 'after_breakfast' THEN 2
        WHEN 'after_lunch' THEN 3
        WHEN 'after_dinner' THEN 4
    END
    `,
                [userId, date]
            )

            report.readings = readingsResult.rows
        }

        return res.status(200).json(report)

    } catch (error) {
        console.error('Report error:', error.message)

        return res.status(500).json({
            message: 'Unable to generate report.'
        })
    }
}

export const getDailyReport = (req, res) => {
    return generateReport(req, res, 'daily')
}

export const getMonthToDateReport = (req, res) => {
    return generateReport(req, res, 'month-to-date')
}

export const getMonthlyReport = (req, res) => {
    return generateReport(req, res, 'monthly')
}