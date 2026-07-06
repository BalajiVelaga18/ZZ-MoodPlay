
import {createBrowserRouter} from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import FaceExpression from './features/Expression/components/FaceExpression';
import Home from './features/home/pages/Home';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import Welcome from './features/auth/components/Welcome';


export const router = createBrowserRouter([

    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/expression',
        element: <FaceExpression />
    },
    {
        path: '/home',
        element: <ProtectedRoute> <Home/> </ProtectedRoute>
    },
    {
        path:'/',
        element:<Welcome />
    }

])