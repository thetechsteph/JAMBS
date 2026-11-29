import { createBrowserRouter, Navigate } from "react-router-dom";


import App  from "./App";
import AuthLayout from "./layouts/AuthLayout";
import StudentLayout from "./layouts/StudentLayout";


import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage  from "../features/auth/pages/RegisterPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import SyllabusPage from "../features/syllabus/pages/SyllabusPage";
import PracticePage from "../features/practice/pages/PracticePage";
import ProgressPage from "../features/progress/pages/ProgressPage";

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
                 {
                    path: "syllabus",
                    element: <SyllabusPage />
                },
                 {
                    path: "practice",
                    element: <PracticePage />
                },
                 {
                    path: "progress",
                    element: <ProgressPage />
                },
            ],
        },
    ],
  },
]); 