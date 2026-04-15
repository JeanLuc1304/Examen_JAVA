import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Citizens from "./pages/Citizens";
import Requests from "./pages/Requests";
import Users from "./pages/Users";
import QRVerification from "./pages/QRVerification";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/admin",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "citizens", element: <Citizens /> },
      { path: "requests", element: <Requests /> },
      { path: "users", element: <Users /> },
      { path: "verify", element: <QRVerification /> },
    ],
  },
]);
