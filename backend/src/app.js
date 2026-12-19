import express from 'express'
import pool from './config/db.js'
import authRoutes from './routes/auth.routes.js'

const app = express()

app.use(express.json())
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Sweety API'
    })
})

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1')

        res.status(200).json({
            status: 'success',
            server: 'running',
            database: 'connected'
        })

    } catch {
        res.status(503).json({
            status: 'error',
            server: 'running',
            database: 'unavailable'
        })
    }
})

export default app