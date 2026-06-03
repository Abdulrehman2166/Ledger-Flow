import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Plus, Download, Bell, Search } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import LedgerBackground from './LedgerBackground';

const PAGE_META = {
  '/':              ['Overview',      'Dashboard'],
  analytics:        ['Analytics',     'Financial Intelligence'],
  journal:          ['Transactions',  'Ledger'],
  transactions:     ['Transactions',  'Ledger'],
  approvals:        ['Approvals',     'Workflow'],
  branches:         ['Branches',      'Network'],
  inventory:        ['Inventory',     'Control'],
  payroll:          ['Payroll',       'Engine'],
  'ai-monitoring':  ['AI',            'Intelligence'],
  invoices:         ['Invoices',      'Registry'],
  expenses:         ['Expenses',      'Ledger'],
  reports:          ['Reports',       'Export'],
  'audit-logs':     ['Audit',         'Trail'],
};

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [time, setTime] = useState(
    new Date().toLocaleTimeString('en-US', { hour12: false })
  );
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(
      () => setTime(new Date().toLocaleTimeString('en-US', { hour12: false })),
      1000
    );
    return () => clearInterval(timer);
  }, []);

  const getPageMeta = () => {
    const path = location.pathname;
    const key =
      path === '/'
        ? '/'
        : Object.keys(PAGE_META).find((k) => path.includes(k)) || null;
    return PAGE_META[key] || ['System', 'Module'];
  };

  const [main, sub] = getPageMeta();

  const handleNewEntry = () => {
    toast.success('Opening invoice registry...');
    navigate('/invoices');
  };

  const handleExport = () => {
    toast.promise(new Promise((r) => setTimeout(r, 1500)), {
      loading: 'Compiling ledger export...',
      success: 'Export ready.',
      error:   'Export failed.',
    });
  };

  return (
    <motion.div
      className="min-h-screen bg-charcoal-950 text-charcoal-100 flex overflow-hidden font-sans"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Animated background (behind everything) */}
      <LedgerBackground />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 min-h-screen ml-[220px] relative z-10 flex flex-col h-screen overflow-y-auto">

        {/* ── Top Bar ──────────────────────────────── */}
        <motion.header
          className="h-[56px] topbar-bg flex items-center px-5 gap-4 sticky top-0 z-40 shrink-0 relative overflow-hidden"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          {/* Topbar shimmer sweep */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 20%, rgba(245,158,11,0.03) 50%, transparent 80%)',
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 12 }}
          />

          {/* Page title */}
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex items-center gap-2"
            >
              {/* 3D depth title */}
              <div className="relative">
                <span
                  className="absolute text-[15px] font-bold tracking-[0.3px] text-amber-500/10 select-none pointer-events-none"
                  style={{ transform: 'translate(1.5px, 1.5px)' }}
                  aria-hidden
                >
                  {main} / {sub}
                </span>
                <span className="text-[15px] font-bold tracking-[0.3px] relative">
                  {main}{' '}
                  <span className="text-amber-400">/ {sub}</span>
                </span>
              </div>

              {/* Live breadcrumb dot */}
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-amber-500/60 ml-1"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-8 h-8 rounded-md flex items-center justify-center bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-400 hover:text-charcoal-100 transition-colors"
            >
              <Search size={14} />
            </motion.button>

            {/* Notification bell */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => toast('No new notifications', { icon: '🔔' })}
              className="relative w-8 h-8 rounded-md flex items-center justify-center bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-400 hover:text-charcoal-100 transition-colors"
            >
              <Bell size={14} />
              <motion.span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-danger-400"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>

            {/* Status + Clock */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-charcoal-800/60 border border-white/5">
              <motion.div
                className="status-dot"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="font-mono text-[11px] text-charcoal-400 tracking-[1px]">{time}</div>
            </div>

            {/* New Entry */}
            <motion.button
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNewEntry}
              className="px-3.5 py-[7px] rounded-md text-xs font-semibold flex items-center gap-1.5 bg-charcoal-800 hover:bg-charcoal-700 border border-white/5 transition-colors"
            >
              <Plus size={13} /> New Entry
            </motion.button>

            {/* Export */}
            <motion.button
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="px-3.5 py-[7px] rounded-md text-xs font-semibold flex items-center gap-1.5 bg-amber-500 text-charcoal-950 hover:bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <Download size={13} className="relative z-10" />
              <span className="relative z-10">Export</span>
            </motion.button>
          </div>
        </motion.header>

        {/* Search bar (slides down when open) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="sticky top-[56px] z-30 px-5 py-2 bg-charcoal-900/95 backdrop-blur border-b border-white/5"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative max-w-md">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-500" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search modules, records..."
                  className="glass-input w-full pl-9 py-2 text-sm"
                  onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Page content ─────────────────────────── */}
        <div className="p-5 md:p-6 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 18, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{   opacity: 0, y: -12, filter: 'blur(2px)' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
};

export default Layout;
