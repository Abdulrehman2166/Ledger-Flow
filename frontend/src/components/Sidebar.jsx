import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    CreditCard,
    Box,
    Users,
    BarChart3,
    Building2,
    PieChart,
    CheckCircle2,
    History,
    BrainCircuit,
    ArrowLeftRight,
    Settings,
    Shield,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { itemVariants } from '../motion/presets';
import logo from '../assets/logo.png';

const Sidebar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navSections = [
        {
            label: 'Core',
            items: [
                { icon: LayoutDashboard, label: 'Dashboard', path: '/', roles: ['Admin', 'Manager', 'Accountant', 'Auditor', 'Financial Analyst', 'Approval Officer', 'Branch Director', 'AI Monitoring Agent'] },
                { icon: BarChart3, label: 'Analytics', path: '/analytics', roles: ['Admin', 'Financial Analyst', 'Branch Director'] },
                { icon: ArrowLeftRight, label: 'Transactions', path: '/journal', badge: '12', roles: ['Admin', 'Manager', 'Accountant', 'Auditor'] },
            ],
        },
        {
            label: 'Modules',
            items: [
                { icon: CheckCircle2, label: 'Approvals', path: '/approvals', badge: '3', roles: ['Admin', 'Approval Officer', 'Branch Director'] },
                { icon: Building2, label: 'Branches', path: '/branches', roles: ['Admin', 'Branch Director'] },
                { icon: Box, label: 'Inventory', path: '/inventory', roles: ['Admin', 'Manager', 'Accountant'] },
                { icon: Users, label: 'Payroll', path: '/payroll', roles: ['Admin', 'Manager', 'Approval Officer'] },
                { icon: BrainCircuit, label: 'AI Intel', path: '/ai-monitoring', badge: '!', badgeDanger: true, roles: ['Admin', 'Auditor', 'AI Monitoring Agent'] },
            ],
        },
        {
            label: 'Finance',
            items: [
                { icon: FileText, label: 'Invoices', path: '/invoices', roles: ['Admin', 'Manager', 'Accountant', 'Approval Officer'] },
                { icon: CreditCard, label: 'Expenses', path: '/expenses', roles: ['Admin', 'Manager', 'Accountant'] },
                { icon: PieChart, label: 'Reports', path: '/reports', roles: ['Admin', 'Financial Analyst', 'Auditor'] },
                { icon: History, label: 'Audit Logs', path: '/audit-logs', roles: ['Admin', 'Auditor'] },
            ],
        },
        {
            label: 'System',
            items: [
                { icon: Shield, label: 'Roles & Access', path: '/roles', roles: ['Admin'] },
                { icon: Settings, label: 'Settings', path: '/settings', roles: ['Admin', 'Manager'] },
            ],
        },
    ];

    return (
        <motion.aside
            className="w-[220px] h-screen fixed left-0 top-0 sidebar-bg flex flex-col z-50 overflow-hidden"
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
        >
            <motion.div variants={itemVariants} className="p-5 border-b border-white/5 pb-4">
                <motion.div
                    className="flex items-center gap-2.5"
                    whileHover={{ scale: 1.02 }}
                >
                    <img src={logo} alt="LedgerFlow Logo" className="w-8 h-8 object-contain shrink-0 mix-blend-screen" />
                    <div>
                        <motion.div className="text-[15px] font-bold tracking-[0.5px]">LedgerFlow</motion.div>
                        <div className="text-[9px] text-charcoal-400 uppercase tracking-[2px] font-mono mt-[1px]">
                            Enterprise OS v4.2
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            <div className="flex-1 overflow-y-auto py-3 scrollbar-hide">
                {navSections.map((section, idx) => {
                    const visibleItems = section.items.filter((item) =>
                        item.roles.includes(user?.role || 'Admin')
                    );
                    if (visibleItems.length === 0) return null;

                    return (
                        <motion.div
                            key={section.label}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * idx }}
                            className={idx > 0 ? 'mt-2' : ''}
                        >
                            <motion.div className="text-[9px] font-semibold text-charcoal-400 uppercase tracking-[2px] px-5 py-2 font-mono">
                                {section.label}
                            </motion.div>
                            {visibleItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    className={({ isActive }) =>
                                        `nav-item-3d relative flex items-center gap-2.5 px-5 py-[9px] text-[13px] font-medium border-l-2 transition-colors duration-200 ${
                                            isActive
                                                ? 'text-amber-400 border-amber-500 bg-amber-500/10'
                                                : 'border-transparent text-charcoal-300 hover:text-charcoal-100 hover:bg-white/5'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {isActive && (
                                                <motion.span
                                                    layoutId="sidebar-active"
                                                    className="absolute inset-0 bg-amber-500/5 border-l-2 border-amber-500"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                            <motion.span
                                                className="relative flex items-center gap-2.5 w-full z-10"
                                                whileHover={{ x: 3 }}
                                                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                                            >
                                                <item.icon size={16} className="shrink-0" />
                                                <span>{item.label}</span>
                                                {item.badge && (
                                                    <span
                                                        className={`ml-auto font-mono text-[9px] font-bold px-[5px] py-[1px] rounded-lg ${
                                                            item.badgeDanger
                                                                ? 'bg-danger-400 text-charcoal-900 animate-pulse'
                                                                : 'bg-amber-600 text-charcoal-900'
                                                        }`}
                                                    >
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </motion.span>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </motion.div>
                    );
                })}
            </div>

            <motion.div
                className="p-3 border-t border-white/5 pb-4 px-5"
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
            >
                <motion.button
                    type="button"
                    className="flex items-center gap-2.5 w-full text-left p-2 -mx-2 rounded-lg"
                    onClick={handleLogout}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="w-[30px] h-[30px] rounded-md bg-gradient-to-br from-amber-600 to-amber-400 flex items-center justify-center text-[11px] font-bold text-charcoal-900 shrink-0">
                        {user?.name?.[0] || 'A'}
                    </div>
                    <div className="overflow-hidden min-w-0">
                        <div className="text-[12px] font-semibold truncate">{user?.name || 'Admin User'}</div>
                        <div className="text-[10px] text-charcoal-400 font-mono truncate">{user?.role || 'Global Admin'}</div>
                    </div>
                </motion.button>
            </motion.div>
        </motion.aside>
    );
};

export default Sidebar;
