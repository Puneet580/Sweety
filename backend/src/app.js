import express from 'express'
import pool from './config/db.js'
import authRoutes from './routes/auth.routes.js'
import cors from 'cors'

const app = express()

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

// Authentication routes
app.use('/api/auth', authRoutes)

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Sweety API'
    })
})

// Health check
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