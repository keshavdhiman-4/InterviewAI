import React, { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import LoadingScreen from '../../../components/LoadingScreen'
import Navbar from '../../../components/Navbar'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

    const { user, loading, submitting, error, handleRegister } = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        const ok = await handleRegister({ username, email, password })
        if (ok) {
            navigate("/")
        }
    }

    if (loading) {
        return (
            <LoadingScreen
                title="Checking your session..."
                subtitle="Connecting to InterviewAI"
            />
        )
    }

    if (user) {
        return <Navigate to="/" replace />
    }

    return (
        <div className="auth-page">
            <Navbar />
            <main className="auth-main">
                <div className="form-container">
                    <h1>Create Account</h1>
                    <p className="auth-subtitle">Start generating personalized interview strategies in seconds.</p>
                    {error && <p className="auth-error" style={{ color: "#ff5c7c", margin: 0, fontSize: "0.875rem" }}>{error}</p>}

                    <form onSubmit={handleSubmit}>

                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <input
                                value={username}
                                onChange={(e) => { setUsername(e.target.value) }}
                                type="text" id="username" name='username' placeholder='Enter username' required disabled={submitting} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                value={email}
                                onChange={(e) => { setEmail(e.target.value) }}
                                type="email" id="email" name='email' placeholder='Enter email address' required disabled={submitting} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                value={password}
                                onChange={(e) => { setPassword(e.target.value) }}
                                type="password" id="password" name='password' placeholder='Enter password' required disabled={submitting} />
                        </div>

                        <button className='button primary-button' disabled={submitting}>
                            {submitting && <span className="btn-spinner" aria-hidden="true" />}
                            {submitting ? "Creating account..." : "Register"}
                        </button>

                    </form>

                    <p className="auth-switch">Already have an account? <Link to={"/login"} >Login</Link> </p>
                </div>
            </main>
        </div>
    )
}

export default Register