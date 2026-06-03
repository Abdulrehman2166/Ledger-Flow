import React, { useState, useEffect } from 'react';
import { 
    TrendingUp, 
    ArrowUp,
    Wallet,
    CreditCard,
    Building,
    Brain,
    Clock,
    Receipt,
    MapPin,
    Check,
    X,
    ArrowDownLeft,
    ArrowUpRight,
    AlertTriangle,
    ArrowLeftRight
} from 'lucide-react';
import { 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';
import PageShell, { AnimatedPanel, StaggerItem } from '../components/PageShell';
import TiltCard from '../components/ui/TiltCard';
import NeonText from '../components/ui/NeonText';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const revenueData = [
    { name: 'Jun', revenue: 620, expenses: 480 },
    { name: 'Jul', revenue: 710, expenses: 510 },
    { name: 'Aug', revenue: 680, expenses: 490 },
    { name: 'Sep', revenue: 820, expenses: 560 },
    { name: 'Oct', revenue: 910, expenses: 620 },
    { name: 'Nov', revenue: 960, expenses: 590 },
];

const branches = [
    { name: 'Karachi HQ', val: '$1.84M', percent: '88%', color: 'bg-success-400', textColor: 'text-success-400' },
    { name: 'Lahore Central', val: '$920K', percent: '55%', color: 'bg-amber-400', textColor: 'text-amber-400' },
    { name: 'Islamabad North', val: '$673K', percent: '40%', color: 'bg-info-400', textColor: 'text-info-400' },
    { name: 'Peshawar West', val: '$211K', percent: '18%', color: 'bg-danger-400', textColor: 'text-danger-400' },
    { name: 'Multan East', val: '$387K', percent: '28%', color: 'bg-teal-400', textColor: 'text-teal-400' },
];

const transactions = [
    { name: 'Client Payment — Nexus Corp', meta: 'INV-2903 · 2 hrs ago', amount: '+$128,500', type: 'income', status: 'CLEARED' },
    { name: 'Server Infrastructure — AWS', meta: 'AUTO · 5 hrs ago', amount: '-$4,220', type: 'expense', status: 'CLEARED' },
    { name: 'Vendor Invoice — Vertex Supplies', meta: 'INV-2847 · Duplicate Risk', amount: '-$32,000', type: 'warning', status: 'FLAGGED' },
    { name: 'Inter-Branch Transfer — LHR', meta: 'BRN-07 → BRN-02 · 1 day ago', amount: '$50,000', type: 'transfer', status: 'PENDING' },
    { name: 'Royalty — Patent License Q4', meta: 'LIC-441 · 2 days ago', amount: '+$8,750', type: 'income', status: 'CLEARED' },
];

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [metrics, setMetrics] = useState({ 
        pendingApprovals: 0, 
        anomalies: 0, 
        branchStats: [],
        pendingList: [],
        loading: true 
    });

    const fetchMetrics = async () => {
        try {
            const [approvals, anomalies, analytics] = await Promise.all([
                api.get('/enterprise/pending-approvals'),
                api.get('/enterprise/ai/anomalies'),
                api.get('/enterprise/analytics/overview')
            ]);

            const totalPending = approvals.data.invoices.length + approvals.data.expenses.length + approvals.data.payrolls.length;
            
            const combinedList = [
                ...approvals.data.invoices.map(x => ({ ...x, type: 'Invoice', label: x.customerName || `Invoice #${x.invoiceNumber}`, amt: x.totalAmount })),
                ...approvals.data.expenses.map(x => ({ ...x, type: 'Expense', label: x.title || x.category, amt: x.amount })),
                ...approvals.data.payrolls.map(x => ({ ...x, type: 'Payroll', label: `Payroll — ${x.employee?.name || 'Staff'}`, amt: x.netSalary }))
            ];

            setMetrics({
                pendingApprovals: totalPending,
                anomalies: anomalies.data.length,
                branchStats: analytics.data.branchPerformance || [],
                pendingList: combinedList.slice(0, 3),
                loading: false
            });
        } catch (err) {
            console.error('Metrics fetch failed', err);
            setMetrics(prev => ({ ...prev, loading: false }));
        }
    };

    useEffect(() => {
        fetchMetrics();
    }, []);

    const handleApprove = async (id, type, status) => {
        try {
            await api.post('/enterprise/approve', { id, type, status });
            toast.success(`${type} ${status}`);
            fetchMetrics();
        } catch (err) {
            toast.error('Action failed');
        }
    };

    return (
        <PageShell className="space-y-4">
            
            {/* KPI STRIP */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            >
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <TiltCard className="kpi-card group">
                        <TrendingUp className="absolute top-4 right-4 opacity-15 text-white" size={20} />
                        <div className="text-[10px] font-medium text-charcoal-400 tracking-[1.5px] uppercase font-mono mb-2">Total Revenue</div>
                        <NeonText text="$4.82M" color="amber" className="text-[22px] mb-1 tracking-[-0.5px] block" />
                        <div className="text-[11px] font-mono flex items-center gap-1 text-success-400">
                            <ArrowUp size={12} /> +14.3% vs last quarter
                        </div>
                    </TiltCard>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <TiltCard className="kpi-card success group">
                        <Wallet className="absolute top-4 right-4 opacity-15 text-white" size={20} />
                        <div className="text-[10px] font-medium text-charcoal-400 tracking-[1.5px] uppercase font-mono mb-2">Net Profit</div>
                        <NeonText text="$1.29M" color="teal" className="text-[22px] mb-1 tracking-[-0.5px] block" />
                        <div className="text-[11px] font-mono flex items-center gap-1 text-success-400">
                            <ArrowUp size={12} /> +8.7% month-over-month
                        </div>
                    </TiltCard>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <TiltCard className="kpi-card danger group">
                        <CreditCard className="absolute top-4 right-4 opacity-15 text-white" size={20} />
                        <div className="text-[10px] font-medium text-charcoal-400 tracking-[1.5px] uppercase font-mono mb-2">Total Expenses</div>
                        <NeonText text="$3.53M" color="red" className="text-[22px] mb-1 tracking-[-0.5px] block" />
                        <div className="text-[11px] font-mono flex items-center gap-1 text-danger-400">
                            <ArrowUp size={12} /> +2.1% operational cost
                        </div>
                    </TiltCard>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                    <TiltCard className="kpi-card info group">
                        <Building className="absolute top-4 right-4 opacity-15 text-white" size={20} />
                        <div className="text-[10px] font-medium text-charcoal-400 tracking-[1.5px] uppercase font-mono mb-2">Active Branches</div>
                        <NeonText text="14" color="cyan" className="text-[22px] mb-1 tracking-[-0.5px] block" />
                        <div className="text-[11px] font-mono flex items-center gap-1 text-success-400">
                            <ArrowUp size={12} /> 2 new this cycle
                        </div>
                    </TiltCard>
                </motion.div>
            </motion.div>

            {/* CONTENT GRID 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 mb-4">
                
                {/* REVENUE CHART */}
                <div className="panel flex flex-col">
                    <div className="panel-header">
                        <div className="text-[13px] font-bold tracking-[0.3px] flex items-center gap-2">
                            <TrendingUp className="text-amber-400" size={16} /> Revenue Stream
                            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-[1px] rounded">LIVE</span>
                        </div>
                        <div className="flex gap-0 border-none m-0">
                            <div className="px-2.5 py-1 text-[10px] font-bold text-amber-400 cursor-pointer">6M</div>
                            <div className="px-2.5 py-1 text-[10px] font-semibold text-charcoal-400 cursor-pointer hover:text-white transition-colors">1Y</div>
                            <div className="px-2.5 py-1 text-[10px] font-semibold text-charcoal-400 cursor-pointer hover:text-white transition-colors">ALL</div>
                        </div>
                    </div>
                    <div className="relative p-4 h-[240px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f87171" stopOpacity={0.15}/>
                                        <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#8891a4', fontSize: 10, fontFamily: "'DM Mono', monospace"}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#8891a4', fontSize: 10, fontFamily: "'DM Mono', monospace"}} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1a1d24', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '6px' }}
                                    itemStyle={{ color: '#fbbf24', fontSize: '11px', fontFamily: "'DM Mono', monospace" }}
                                    labelStyle={{ color: '#e0e3ea', fontWeight: 'bold', fontSize: '12px' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                                <Area type="monotone" dataKey="expenses" stroke="#f87171" strokeDasharray="4 3" fillOpacity={1} fill="url(#colorExp)" strokeWidth={1.5} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI + APPROVALS */}
                <div className="panel flex flex-col">
                    <div className="panel-header">
                        <div className="text-[13px] font-bold tracking-[0.3px] flex items-center gap-2">
                            <Brain className="text-danger-400" size={16} /> AI Anomaly Monitor
                        </div>
                        <span className="text-[10px] font-mono text-danger-400 border border-danger-400/30 px-1.5 py-[1px] rounded">{metrics.anomalies || 2} FLAGS</span>
                    </div>
                    <div className="pt-3">
                        <div className="ai-alert">
                            <div className="text-[9px] font-bold font-mono text-danger-400 border border-danger-400/40 px-[5px] py-[1px] rounded-[3px] shrink-0 mt-[1px]">ALERT</div>
                            <div className="text-[11px] text-charcoal-200 leading-[1.5]"><strong className="text-danger-400">Duplicate invoice detected</strong> — INV-2847 matches INV-2801 (Vertex Supplies). Flagged for review.</div>
                        </div>
                        <div className="flex items-start gap-2.5 px-3.5 py-2.5 mx-[18px] mb-3 bg-amber-500/5 border border-amber-500/25 rounded-lg">
                            <div className="text-[9px] font-bold font-mono text-amber-400 border border-amber-500/40 px-[5px] py-[1px] rounded-[3px] shrink-0 mt-[1px]">WARN</div>
                            <div className="text-[11px] text-charcoal-200 leading-[1.5]"><strong className="text-amber-400">Spending spike</strong> — Branch KHI-03 exceeded budget cap by <strong className="text-amber-400">23%</strong> in Logistics.</div>
                        </div>
                    </div>
                    <div className="panel-header border-t border-white/5 mt-1">
                        <div className="text-[13px] font-bold tracking-[0.3px] flex items-center gap-2">
                            <Clock className="text-amber-400" size={16} /> Pending Approvals
                        </div>
                        <div 
                            onClick={() => navigate('/approvals')}
                            className="text-[11px] text-amber-400 cursor-pointer font-medium opacity-80 hover:opacity-100 transition-opacity"
                        >
                            View all →
                        </div>
                    </div>
                    <div className="flex flex-col">
                        {metrics.pendingList.map((item) => (
                            <div key={item._id} className="approval-item">
                                <div className="flex-1">
                                    <div className="text-[11px] font-semibold">{item.label}</div>
                                    <div className="text-[10px] text-charcoal-400 font-mono">Req by {item.createdBy?.name || item.recordedBy?.name || 'Staff'}</div>
                                </div>
                                <div className="text-[12px] font-bold font-mono text-amber-400 mr-2">
                                    ${(item.amt || 0).toLocaleString()}
                                </div>
                                <button 
                                    onClick={() => handleApprove(item._id, item.type, 'Approved')}
                                    className="px-2.5 py-1 bg-success-400/10 border border-success-400/20 rounded text-success-400 text-[10px] font-bold hover:bg-success-400/20 transition-colors"
                                >
                                    ✓
                                </button>
                                <button 
                                    onClick={() => handleApprove(item._id, item.type, 'Rejected')}
                                    className="px-2.5 py-1 bg-danger-400/10 border border-danger-400/20 rounded text-danger-400 text-[10px] font-bold hover:bg-danger-400/20 transition-colors ml-1"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                        {metrics.pendingList.length === 0 && (
                            <div className="py-8 text-center text-xs text-charcoal-500 italic">
                                No pending approval requests.
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* CONTENT GRID 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 mb-4">
                
                {/* TRANSACTIONS */}
                <div className="panel">
                    <div className="panel-header">
                        <div className="text-[13px] font-bold tracking-[0.3px] flex items-center gap-2">
                            <Receipt className="text-amber-400" size={16} /> Recent Transactions
                        </div>
                        <div 
                            onClick={() => navigate('/journal')}
                            className="text-[11px] text-amber-400 cursor-pointer font-medium opacity-80 hover:opacity-100 transition-opacity"
                        >
                            See all →
                        </div>
                    </div>
                    <div className="flex flex-col">
                        {transactions.map((tx, idx) => (
                            <div key={idx} className="tx-item">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                    tx.type === 'income' ? 'bg-success-400/10 text-success-400' : 
                                    tx.type === 'expense' ? 'bg-danger-400/10 text-danger-400' :
                                    tx.type === 'warning' ? 'bg-amber-500/10 text-amber-400' :
                                    'bg-info-400/10 text-info-400'
                                }`}>
                                    {tx.type === 'income' ? <ArrowDownLeft size={16} /> : 
                                     tx.type === 'expense' ? <ArrowUpRight size={16} /> :
                                     tx.type === 'warning' ? <AlertTriangle size={16} /> :
                                     <ArrowLeftRight size={16} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-[12px] font-semibold mb-[2px] truncate">{tx.name}</div>
                                    <div className="text-[10px] text-charcoal-400 font-mono truncate">{tx.meta}</div>
                                </div>
                                <div className={`text-[13px] font-bold font-mono text-right ${
                                    tx.type === 'income' ? 'text-success-400' : 
                                    tx.type === 'expense' || tx.type === 'warning' ? 'text-danger-400' :
                                    'text-info-400'
                                }`}>{tx.amount}</div>
                                <div className={`text-[9px] font-mono px-1.5 py-[2px] rounded-[3px] uppercase tracking-[0.5px] shrink-0 ${
                                    tx.status === 'CLEARED' ? 'bg-success-400/10 text-success-400' :
                                    tx.status === 'FLAGGED' ? 'bg-danger-400/10 text-danger-400' :
                                    'bg-amber-500/10 text-amber-400'
                                }`}>{tx.status}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BRANCH LIQUIDITY */}
                <div className="panel">
                    <div className="panel-header">
                        <div className="text-[13px] font-bold tracking-[0.3px] flex items-center gap-2">
                            <MapPin className="text-amber-400" size={16} /> Branch Liquidity
                        </div>
                        <div 
                            onClick={() => navigate('/branches')}
                            className="text-[11px] text-amber-400 cursor-pointer font-medium opacity-80 hover:opacity-100 transition-opacity"
                        >
                            Manage →
                        </div>
                    </div>
                    <div className="py-2">
                        {branches.map((b, idx) => (
                            <React.Fragment key={idx}>
                                <div className="branch-item">
                                    <div className={`w-2 h-2 rounded-[2px] shrink-0 ${b.color}`}></div>
                                    <div className="text-[12px] font-semibold flex-1">{b.name}</div>
                                    <div className={`text-[12px] font-mono font-semibold ${b.textColor}`}>{b.val}</div>
                                </div>
                                <div className="h-[3px] bg-charcoal-700 rounded-[2px] mx-[18px] mb-1 overflow-hidden">
                                    <div className={`h-full rounded-[2px] ${b.color}`} style={{ width: b.percent }}></div>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="px-[18px] py-2.5 border-t border-white/5">
                        <div className="text-[10px] text-charcoal-400 font-mono tracking-[0.5px]">TOTAL LIQUIDITY</div>
                        <div className="text-[18px] font-bold text-amber-400 mt-[2px] flex items-end gap-2">
                            $4.03M <span className="text-[11px] text-success-400 font-medium mb-[3px]">↑ Healthy</span>
                        </div>
                    </div>
                </div>
            </div>
            
        </PageShell>
    );
};

export default Dashboard;
