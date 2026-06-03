import React, { useState, useEffect } from 'react';
import { 
    History, 
    Search, 
    Filter, 
    User, 
    ShieldAlert, 
    Activity,
    Calendar,
    Terminal,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await api.get('/enterprise/audit-logs');
            setLogs(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const severityColors = {
        Low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        Medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        High: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
        Critical: 'bg-red-500/10 text-red-500 border-red-500/20'
    };

    if (loading) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 bg-accent-purple/10 text-accent-purple rounded-2xl">
                            <History size={24} />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter">Enterprise <span className="text-gray-500">Audit Trail</span></h2>
                    </div>
                    <p className="text-gray-400">Immutable ledger of all system interactions and state changes.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 glass-card overflow-hidden">
                    <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search logs..." 
                                    className="glass-input pl-10 w-64 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white/2">
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Timestamp</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">User</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Action</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Module</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Severity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {logs.map((log) => (
                                    <tr key={log._id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4 text-xs font-mono text-gray-400">
                                            {new Date(log.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center text-[10px] font-bold text-primary-400">
                                                    {log.user?.name?.[0]}
                                                </div>
                                                <span className="text-sm font-bold">{log.user?.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-mono text-primary-400">
                                            {log.action}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {log.module}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${severityColors[log.severity]}`}>
                                                {log.severity}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="glass-card p-6 border-l-4 border-l-primary-500">
                        <Activity className="text-primary-500 mb-4" size={24} />
                        <h3 className="text-lg font-bold mb-1">System Health</h3>
                        <p className="text-xs text-gray-500">All logging systems operational. Data parity established.</p>
                    </div>

                    <div className="glass-card p-6 bg-gradient-to-br from-accent-purple/10 to-transparent">
                        <Terminal className="text-accent-purple mb-4" size={24} />
                        <h3 className="text-lg font-bold mb-1">Audit Policy</h3>
                        <p className="text-xs text-gray-500">Logs are cryptographically signed and immutable. Rotation active every 90 days.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuditLogs;
