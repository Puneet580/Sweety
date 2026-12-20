import { apiRequest } from './api'

export const getReport = (type, date, signal) => {
    return apiRequest(
        `/reports/${type}?date=${encodeURIComponent(date)}`,
        { signal }
    )
}