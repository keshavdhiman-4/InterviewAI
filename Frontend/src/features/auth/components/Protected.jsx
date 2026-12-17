import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'
import LoadingScreen from "../../../components/LoadingScreen";

const Protected = ({children}) => {
    const { loading, user } = useAuth()

    if (loading) {
        return (
            <LoadingScreen
                title="Checking your session..."
                subtitle="Waking up the server and verifying your account."
                showElapsed
                hint="First load can take a few seconds"
            />
        )
    }

    if (!user) {
        return <Navigate to={'/login'} />
    }
    
    return children
}

export default Protected