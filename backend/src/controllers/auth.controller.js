import bcrypt from 'bcrypt'
import pool from '../config/db.js'
import jwt from 'jsonwebtoken'

export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body ?? {}

        // Validate required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Name, email and password are required.'
            })
        }

        const normalizedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()

        // Validate name and email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (normalizedName.length > 100) {
            return res.status(400).json({
                message: 'Name must not exceed 100 characters.'
            })
        }

        if (
            !emailRegex.test(normalizedEmail) ||
            normalizedEmail.length > 255
        ) {
            return res.status(400).json({
                message: 'Please enter a valid email address.'
            })
        }

        // Validate password
        if (
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters and at most 72 bytes.'
            })
        }

        // Check whether user already exists
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [normalizedEmail]
        )

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: 'An account with this email already exists.'
            })
        }

        // Hash the password
        const passwordHash = await bcrypt.hash(password, 12)

        // Create the user
        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
            [normalizedName, normalizedEmail, passwordHash]
        )

        return res.status(201).json({
            message: 'Account created successfully.',
            user: result.rows[0]
        })

    } catch (error) {

        // Handle duplicate email database constraint
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'An account with this email already exists.'
            })
        }

        console.error('Signup error:', error.message)

        return res.status(500).json({
            message: 'Something went wrong. Please try again.'
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {}

        // Validate input
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Email and password are required.'
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        // Find user in PostgreSQL
        const result = await pool.query(
            `SELECT id, name, email, password_hash
       FROM users
       WHERE email = $1`,
            [normalizedEmail]
        )

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        const user = result.rows[0]

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        )

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            {
                algorithm: 'HS256',
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        )

        return res.status(200).json({
            message: 'Login successful.',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        console.error('Login error:', error.message)

        return res.status(500).json({
            message: 'Something went wrong. Please try again.'
        })
    }
}

export const getMe = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, name, email, created_at
       FROM users
       WHERE id = $1`,
            [req.user.id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found.'
            })
        }

        return res.status(200).json({
            user: result.rows[0]
        })

    } catch (error) {
        console.error('Get user error:', error.message)

        return res.status(500).json({
            message: 'Something went wrong.'
        })
    }
}
