import { useState, useEffect } from 'react'
import { AuthContext } from './AuthContext'

import {
    loginUser,
    getCurrentUser
} from '../services/auth.service'

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const initializeAuth = async () => {
            const token = sessionStorage.getItem('token')

            if (!token) {
                setLoading(false)
                return
            }

            try {
                const data = await getCurrentUser()
                setUser(data.user)

            } catch {
                sessionStorage.removeItem('token')
                setUser(null)

            } finally {
                setLoading(false)
            }
        }

        initializeAuth()
    }, [])

    const login = async (credentials) => {
        const data = await loginUser(credentials)

        sessionStorage.setItem('token', data.token)

        setUser(data.user)

        return data
    }

    const logout = () => {
        sessionStorage.removeItem('token')
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(user)
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}