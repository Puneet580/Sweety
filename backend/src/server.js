import app from './app.js'
import pool from './config/db.js'

const PORT = process.env.PORT || 8000

async function startServer() {
    try {
        await pool.query('SELECT 1')

        console.log('PostgreSQL connected successfully')

        const server = app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })

        server.on('error', (error) => {
            console.error('Server error:', error.message)
            process.exit(1)
        })

    } catch (error) {
        console.error('Database connection failed:', error.message)
        process.exit(1)
    }
}

startServer()