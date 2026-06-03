import React, { useState, useEffect } from 'react';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    AreaChart, 
    Area,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { 
    TrendingUp, 
    TrendingDown, 
    DollarSign, 
    PieChart as PieIcon, 
    BarChart3,
    Zap,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import PageShell, { PageLoader } from '../components/PageShell';

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const res = await api.get('/enterprise/analytics/overview');
            setData(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
        </div>
    );

    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

    return (
        <PageShell className="space-y-8">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-primary-500/10 text-primary-500 rounded-2xl">
                        <Zap size={24} />
                    </div>
                    <h2 className="text-3xl font-black tracking-tighter">Intelligence <span className="text-gray-500">Analytics</span></h2>
                </div>
                <p className="text-gray-400">Enterprise-wide performance metrics and predictive forecasting.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6 min-h-[400px]"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold">Branch Comparison</h3>
                            <p className="text-xs text-gray-500 uppercase font-black tracking-widest mt-1">Revenue vs Expenses</p>
                        </div>
                        <BarChart3 className="text-primary-400" size={20} />
                    </div>
                    
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="99%" height={300}>
                            <BarChart data={data?.branchPerformance} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip 
                                    contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ fontSize: '12px' }}
                                />
                                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expenses" fill="#ec4899" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6 min-h-[400px] flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold">Profit Distribution</h3>
                            <p className="text-xs text-gray-500 uppercase font-black tracking-widest mt-1">By Branch Contribution</p>
                        </div>
                        <PieIcon className="text-accent-purple" size={20} />
                    </div>
                    
                    <div className="flex-1 w-full relative min-h-[300px]">
                        <ResponsiveContainer width="99%" height={300}>
                            <PieChart>
                                <Pie
                                    data={data?.branchPerformance}
                                    dataKey="profit"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                >
                                    {data?.branchPerformance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Highest Revenue Branch', value: data?.branchPerformance.sort((a,b) => b.revenue - a.revenue)[0]?.name || 'N/A', icon: TrendingUp, color: 'text-emerald-500' },
                    { label: 'Least Efficient Branch', value: data?.branchPerformance.sort((a,b) => (b.expenses/b.revenue) - (a.expenses/a.revenue))[0]?.name || 'N/A', icon: TrendingDown, color: 'text-red-500' },
                    { label: 'Avg Monthly Growth', value: '+12.5%', icon: DollarSign, color: 'text-primary-500' }
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-xl font-bold mt-0.5">{stat.value}</h3>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </PageShell>
    );
};

export default Analytics;
