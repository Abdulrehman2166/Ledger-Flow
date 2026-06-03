import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CyberpunkDashboard from './pages/CyberpunkDashboard';
import Invoices from './pages/Invoices';
import Inventory from './pages/Inventory';
import Expenses from './pages/Expenses';
import Payroll from './pages/Payroll';
import TransactionJournal from './pages/TransactionJournal';
import Branches from './pages/Branches';
import Reports from './pages/Reports';
import Approvals from './pages/Approvals';
import AuditLogs from './pages/AuditLogs';
import Analytics from './pages/Analytics';
import AIMonitoring from './pages/AIMonitoring';
import Landing from './pages/Landing';
import Login from './pages/Login';
import ComponentShowcase from './pages/ComponentShowcase';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/ui/CustomCursor';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <LoadingScreen message="Authenticating session..." />;
    if (!user) return <Navigate to="/login" />;
    return <Layout>{children}</Layout>;
};

const RootRoute = () => {
    const { user, loading } = useAuth();
    if (loading) return <LoadingScreen message="Loading LedgerFlow..." />;
    if (user) return <Layout><Dashboard /></Layout>;
    return <Landing />;
};

const App = () => (
    <AuthProvider>
        <Router>
            <CustomCursor />
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#1a1d24',
                        color: '#e0e3ea',
                        border: '1px solid rgba(245,158,11,0.25)',
                    },
                }}
            />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/showcase" element={<ComponentShowcase />} />
                <Route path="/cyberpunk" element={<CyberpunkDashboard />} />
                <Route path="/" element={<RootRoute />} />
                <Route path="/branches" element={<ProtectedRoute><Branches /></ProtectedRoute>} />
                <Route path="/invoices" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
                <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
                <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
                <Route path="/payroll" element={<ProtectedRoute><Payroll /></ProtectedRoute>} />
                <Route path="/journal" element={<ProtectedRoute><TransactionJournal /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
                <Route path="/approvals" element={<ProtectedRoute><Approvals /></ProtectedRoute>} />
                <Route path="/audit-logs" element={<ProtectedRoute><AuditLogs /></ProtectedRoute>} />
                <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
                <Route path="/ai-monitoring" element={<ProtectedRoute><AIMonitoring /></ProtectedRoute>} />
                <Route path="/intro" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    </AuthProvider>
);

export default App;
