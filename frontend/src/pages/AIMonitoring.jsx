import React, { useState, useEffect } from 'react';
import { 
    BrainCircuit, 
    AlertCircle, 
    ShieldAlert, 
    Zap, 
    Search,
    RefreshCcw,
    CheckCircle,
    Loader2,
    ShieldCheck,
    Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import TiltCard from '../components/TiltCard';

const AIMonitoring = () => {
    const [anomalies, setAnomalies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        fetchAnomalies();
    }, []);

    const fetchAnomalies = async () => {
        setLoading(true);
        try {
            const res = await api.get('/enterprise/ai/anomalies');
            setAnomalies(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const runScan = () => {
        setIsScanning(true);
        setTimeout(() => {
            fetchAnomalies();
            setIsScanning(false);
        }, 2000);
    };

    if (loading && !isScanning) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 bg-accent-cyan/10 text-accent-cyan rounded-2xl">
                            <BrainCircuit size={24} />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter">AI <span className="text-gray-500">Monitoring Node</span></h2>
                    </div>
                    <p className="text-gray-400">Autonomous pattern detection and financial threat intelligence.</p>
                </div>
                <button 
                    onClick={runScan}
                    disabled={isScanning}
                    className="flex items-center gap-2 px-6 py-3 bg-accent-cyan text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:opacity-90 transition-all disabled:opacity-50"
                >
                    {isScanning ? <RefreshCcw size={16} className="animate-spin" /> : <RefreshCcw size={16} />}
                    {isScanning ? 'Scanning Network...' : 'Initiate Deep Scan'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <TiltCard>
                        <div className="glass-card overflow-hidden">
                            <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                                <h3 className="font-bold flex items-center gap-2">
                                    <ShieldAlert size={18} className="text-accent-pink" />
                                    Active Anomalies
                                </h3>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    {anomalies.length} Threats Detected
                                </span>
                            </div>
                            
                            <div className="divide-y divide-white/5">
                                <AnimatePresence mode="popLayout">
                                    {anomalies.map((anomaly, i) => (
                                        <motion.div 
                                            key={anomaly.item._id || i}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="p-6 flex items-start gap-4 hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <div className={`p-3 rounded-xl shrink-0 ${
                                                anomaly.severity === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-500'
                                            }`}>
                                                <AlertCircle size={20} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="font-bold text-sm">{anomaly.type}</h4>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                                                        anomaly.severity === 'High' ? 'text-red-500' : 'text-orange-500'
                                                    }`}>
                                                        {anomaly.severity} RISK
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-400 mb-3">{anomaly.reason}</p>
                                                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                                    <span>ID: {anomaly.item._id?.slice(-8)}</span>
                                                    <span>Value: ${ (anomaly.item.amount || anomaly.item.totalAmount || 0).toLocaleString() }</span>
                                                </div>
                                            </div>
                                            <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white/5 rounded-lg transition-all text-gray-500 hover:text-white">
                                                <ShieldCheck size={16} />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                {anomalies.length === 0 && (
                                    <div className="py-20 flex flex-col items-center justify-center text-gray-500">
                                        <CheckCircle size={40} className="text-emerald-500 mb-4 opacity-20" />
                                        <p className="font-bold">System Secure</p>
                                        <p className="text-xs">No active anomalies detected in current cycle.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </TiltCard>
                </div>

                <div className="space-y-6">
                    <TiltCard>
                        <div className="glass-card p-6 border-l-4 border-l-accent-cyan bg-gradient-to-br from-accent-cyan/5 to-transparent h-full">
                            <Zap className="text-accent-cyan mb-4" size={24} />
                            <h3 className="text-lg font-bold mb-2">Predictive Analysis</h3>
                            <div className="space-y-4 mt-6">
                                {[
                                    { label: 'Fraud Vulnerability', value: 'Low', color: 'text-emerald-500' },
                                    { label: 'Expense Projection', value: '+4.2%', color: 'text-orange-500' },
                                    { label: 'Cashflow Stability', value: 'High', color: 'text-emerald-500' }
                                ].map(item => (
                                    <div key={item.label} className="flex justify-between items-center pb-2 border-b border-white/5">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.label}</span>
                                        <span className={`text-xs font-bold ${item.color}`}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </TiltCard>

                    <TiltCard>
                        <div className="glass-card p-6 border-l-4 border-l-accent-purple h-full">
                            <Activity className="text-accent-purple mb-4" size={24} />
                            <h3 className="text-lg font-bold mb-2">Operational Pulse</h3>
                            <div className="mt-4 h-32 flex items-end gap-1">
                                {[40, 70, 45, 90, 65, 80, 50, 75, 95, 60].map((h, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        className="flex-1 bg-accent-purple/20 rounded-t-sm"
                                    />
                                ))}
                            </div>
                            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest text-center mt-3">Network Utilization</p>
                        </div>
                    </TiltCard>
                </div>
            </div>
        </div>
    );
};

export default AIMonitoring;
