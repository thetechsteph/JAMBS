import { createBrowserRouter, Navigate } from "react-router-dom";


import App  from "./App";
import AuthLayout from "./layouts/AuthLayout";
import StudentLayout from "./layouts/StudentLayout";


import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage  from "../features/auth/pages/RegisterPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children : [
        {
            element: <AuthLayout />,
            children: [
                {
                    path: "login",
                    element: <LoginPage />
                },
                {
                    path: "register",
                    element: <RegisterPage />
                },
            ],
        },
        {
            path: "student",
            element: <StudentLayout />,
            children: [
                {
                    index: true,
                    element: <Navigate to = "dashboard" replace/>
                },
                {
                    path: "dashboard",
                    element: <DashboardPage />
                },
            ],
        },
    ],
  },
]); 