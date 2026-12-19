import { Router } from 'express'

import { authenticate } from '../middleware/auth.middleware.js'

import {
    getDailyReport,
    getMonthToDateReport,
    getMonthlyReport
} from '../controllers/reports.controller.js'

const router = Router()

router.use(authenticate)

router.get('/daily', getDailyReport)

router.get('/month-to-date', getMonthToDateReport)

router.get('/monthly', getMonthlyReport)

export default router