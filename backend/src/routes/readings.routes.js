import { Router } from 'express'

import {
    createReading,
    getReadings,
    getReadingById,
    updateReading,
    deleteReading
} from '../controllers/readings.controller.js'

import {
    authenticate
} from '../middleware/auth.middleware.js'

const router = Router()

router.use(authenticate)

router.post('/', createReading)

router.get('/', getReadings)

router.get('/:id', getReadingById)

router.put('/:id', updateReading)

router.delete('/:id', deleteReading)

export default router