/**
 * Application Root & Router Configuration
 *
 * Wraps the application in `AuthProvider` and `BrowserRouter`, configures public
 * authentication routes, protected user routes inside `DashboardLayout`,
 * and admin-only routes guarded by `ProtectedRoute`.
 */
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import {
    ProtectedRoute,
    PublicRoute,
} from "./components/auth/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import NotesList from "./pages/notes/NotesList";
import CreateNote from "./pages/notes/CreateNote";
import NoteDetails from "./pages/notes/NoteDetails";
import AdminDashboard from "./pages/admin/AdminDashboard";

/**
 * Root React component defining all client-side routes.
 *
 * @returns {import('react').JSX.Element}
 */
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Hero / Landing Page (visible to all users) */}
                    <Route path="/" element={<Home />} />

                    {/* Public Auth Routes (redirect to /dashboard if already signed in) */}
                    <Route element={<PublicRoute />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route
                            path="/forgot-password"
                            element={<ForgotPassword />}
                        />
                    </Route>

                    {/* Protected Authenticated Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<DashboardLayout />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/notes" element={<NotesList />} />
                            <Route
                                path="/notes/create"
                                element={<CreateNote />}
                            />
                            <Route
                                path="/notes/:noteId"
                                element={<NoteDetails />}
                            />

                            {/* Admin-Only Routes */}
                            <Route element={<ProtectedRoute requireAdmin />}>
                                <Route
                                    path="/admin"
                                    element={<AdminDashboard />}
                                />
                            </Route>
                        </Route>
                    </Route>

                    {/* Unknown Route Fallback */}
                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
