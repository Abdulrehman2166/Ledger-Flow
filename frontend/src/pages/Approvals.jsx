import React, { useState, useEffect } from 'react';
import { 
    CheckCircle2, 
    XCircle, 
    Clock, 
    FileText, 
    CreditCard, 
    Users,
    ShieldCheck,
    AlertTriangle,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const Approvals = () => {
    const [pending, setPending] = useState({ invoices: [], expenses: [], payrolls: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPending();
    }, []);

    const fetchPending = async () => {
        try {
            const res = await api.get('/enterprise/pending-approvals');
            setPending(res.data);
        } catch (err) {
            toast.error('Failed to load pending approvals');
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, type, status) => {
        try {
            await api.post('/enterprise/approve', { id, type, status });
            toast.success(`${type} ${status}`);
            fetchPending();
        } catch (err) {
            toast.error('Action failed');
        }
    };

    if (loading) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
        </div>
    );

    const ApprovalSection = ({ title, items, type, icon: Icon, color }) => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
                <div className={`p-2 rounded-lg bg-${color}-500/10 text-${color}-500`}>
                    <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <span className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    {items.length} Pending
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {items.map((item) => (
                    <motion.div
                        key={item._id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-5 space-y-4 group"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    {type === 'Payroll' ? item.month : item.invoiceNumber || item.category}
                                </p>
                                <h4 className="text-sm font-bold mt-1">
                                    {item.customerName || item.title || item.employee?.name}
                                </h4>
                            </div>
                            <p className="text-lg font-black text-white">
                                ${ (item.totalAmount || item.amount || item.netSalary).toLocaleString() }
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock size={14} />
                            <span>Requested by {item.createdBy?.name || item.recordedBy?.name || 'System'}</span>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <button
                                onClick={() => handleAction(item._id, type, 'Approved')}
                                className="flex-1 py-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                            >
                                <CheckCircle2 size={14} /> Approve
                            </button>
                            <button
                                onClick={() => handleAction(item._id, type, 'Rejected')}
                                className="flex-1 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                            >
                                <XCircle size={14} /> Reject
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
            {items.length === 0 && (
                <div className="py-12 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-gray-500 italic text-sm">
                    No pending {title.toLowerCase()}
                </div>
            )}
        </div>
    );

    return (
        <div className="space-y-12">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-primary-500/10 text-primary-500 rounded-2xl">
                        <ShieldCheck size={24} />
                    </div>
                    <h2 className="text-3xl font-black tracking-tighter">Approval <span className="text-gray-500">Terminal</span></h2>
                </div>
                <p className="text-gray-400">Review and authorize financial operations across the enterprise.</p>
            </div>

            <div className="space-y-16">
                <ApprovalSection title="Invoices" items={pending.invoices} type="Invoice" icon={FileText} color="primary" />
                <ApprovalSection title="Expenses" items={pending.expenses} type="Expense" icon={CreditCard} color="pink" />
                <ApprovalSection title="Payrolls" items={pending.payrolls} type="Payroll" icon={Users} color="emerald" />
            </div>
        </div>
    );
};

export default Approvals;
