import jwt from 'jsonwebtoken'

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization

    // Check whether token exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Authentication required.'
        })
    }

    const token = authHeader.split(' ')[1]

    try {
        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        )

        if (!Number.isInteger(decoded.userId)) {
            return res.status(401).json({
                message: 'Invalid token.'
            })
        }

        // Attach user identity to request
        req.user = {
            id: decoded.userId
        }

        next()

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Session expired. Please log in again.'
            })
        }

        return res.status(401).json({
            message: 'Invalid token.'
        })
    }
}