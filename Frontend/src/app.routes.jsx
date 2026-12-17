import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import Landing from "./features/landing/pages/Landing";
import Profile from "./features/profile/pages/Profile";
import LoadingScreen from "./components/LoadingScreen";
import { useAuth } from "./features/auth/hooks/useAuth";

const RootRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <LoadingScreen
                title="Loading InterviewAI..."
                subtitle="Checking your session"
            />
        );
    }

    return user ? <Home /> : <Landing />;
};

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootRoute />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/profile",
        element: <Protected><Profile /></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    }
]);
