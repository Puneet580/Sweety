import { apiRequest } from './api.js'

export const getReadings = () => {
    return apiRequest('/readings')
}

export const getReadingById = (id) => {
    return apiRequest(`/readings/${id}`)
}

export const createReading = (readingData) => {
    return apiRequest('/readings', {
        method: 'POST',
        body: JSON.stringify(readingData)
    })
}

export const updateReading = (id, readingData) => {
    return apiRequest(`/readings/${id}`, {
        method: 'PUT',
        body: JSON.stringify(readingData)
    })
}

export const deleteReading = (id) => {
    return apiRequest(`/readings/${id}`, {
        method: 'DELETE'
    })
}