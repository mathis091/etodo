import {jwtDecode} from 'jwt-decode';

export const getToken = () => {
    return localStorage.getItem('token')
}

export const isTokenValid = () => {
    const token = getToken() 

    if (!token) return false

    try {
        const decoded = jwtDecode(token)

        const now = Date.now() / 1000
        
        if (decoded.exp < now) {
            logout()
            return false
        }

        return true

    } catch (error) {
        console.error('Invalid token:', error)
        logout()
        return false
    }
}

export const getTokenData = () => {
    const token = getToken()

    if (!token) return null

    try {
        const decoded = jwtDecode(token)
        return decoded
    } catch (error) {
        console.error('Invalid token:', error)
        return null
    }
}

export const logout = () => {
    localStorage.removeItem('token')
}

export const isAuthenticated = () => {
    return isTokenValid()
}