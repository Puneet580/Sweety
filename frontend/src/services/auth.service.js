import { apiRequest } from './api'

export const signupUser = (userData) => {
    return apiRequest('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(userData)
    })
}

export const loginUser = (credentials) => {
    return apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    })
}

export const getCurrentUser = () => {
    return apiRequest('/auth/me')
}