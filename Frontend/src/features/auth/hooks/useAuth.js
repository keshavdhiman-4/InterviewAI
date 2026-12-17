import { useContext, useState } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState(null)

    const extractErrorMessage = (err, fallback) => {
        return err?.response?.data?.message || err?.message || fallback
    }

    const handleLogin = async ({ email, password }) => {
        setSubmitting(true)
        setError(null)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return true
        } catch (err) {
            setError(extractErrorMessage(err, "Login failed. Please try again."))
            return false
        } finally {
            setSubmitting(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setSubmitting(true)
        setError(null)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return true
        } catch (err) {
            setError(extractErrorMessage(err, "Registration failed. Please try again."))
            return false
        } finally {
            setSubmitting(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        setError(null)
        try {
            await logout()
            setUser(null)
        } catch (err) {
            setError(extractErrorMessage(err, "Logout failed."))
        } finally {
            setLoading(false)
        }
    }

    return { user, loading, submitting, error, handleRegister, handleLogin, handleLogout }
}