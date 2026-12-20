import express from 'express'
import cors from 'cors'

import pool from './config/db.js'
import authRoutes from './routes/auth.routes.js'
import readingsRoutes from './routes/readings.routes.js'
import reportsRoutes from './routes/reports.routes.js'

const app = express()

// 1. Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

// 2. API routes
app.use('/api/auth', authRoutes)
app.use('/api/readings', readingsRoutes)
app.use('/api/reports', reportsRoutes)

// 3. Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Sweety API'
    })
})

// 4. Health check
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1')

        return res.status(200).json({
            status: 'success',
            server: 'running',
            database: 'connected'
        })

    } catch {
        return res.status(503).json({
            status: 'error',
            server: 'running',
            database: 'unavailable'
        })
    }
})

export default app