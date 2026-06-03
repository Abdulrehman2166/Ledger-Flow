import React, { useState, useEffect } from 'react';
import { History, ArrowUpCircle, ArrowDownCircle, Search, Filter, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const TYPE_STYLES = {
    Income: { text: 'text-green-500', bg: 'bg-green-500/10 border-green-500/20', icon: ArrowUpCircle },
    Expense: { text: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: ArrowDownCircle },
};

const TransactionJournal = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const res = await api.get('/transactions');
            setTransactions(res.data);
        } catch {
            toast.error('Failed to load transaction journal');
        } finally {
            setLoading(false);
        }
    };

    const filtered = transactions.filter(t => {
        const matchSearch = t.category?.toLowerCase().includes(search.toLowerCase()) ||
            t.description?.toLowerCase().includes(search.toLowerCase());
        const matchType = typeFilter === 'All' || t.type === typeFilter;
        return matchSearch && matchType;
    });

    const totalIncome = transactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
    const netFlow = totalIncome - totalExpense;

    if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-500 animate-spin" /></div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold">Transaction <span className="text-gray-500">Journal</span></h2>
                    <p className="text-gray-400 mt-1">Immutable audit trail of all financial activity.</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-semibold">
                    <Download size={20} /> Export Ledger
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="glass-card p-5 border-l-4 border-l-green-500">
                    <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-1">Total Income</p>
                    <h3 className="text-2xl font-bold text-green-500">+${totalIncome.toLocaleString()}</h3>
                </div>
                <div className="glass-card p-5 border-l-4 border-l-red-500">
                    <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-1">Total Expenses</p>
                    <h3 className="text-2xl font-bold text-red-400">-${totalExpense.toLocaleString()}</h3>
                </div>
                <div className={`glass-card p-5 border-l-4 ${netFlow >= 0 ? 'border-l-primary-500' : 'border-l-red-500'}`}>
                    <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-1">Net Cash Flow</p>
                    <h3 className={`text-2xl font-bold ${netFlow >= 0 ? 'text-primary-400' : 'text-red-400'}`}>
                        {netFlow >= 0 ? '+' : '-'}${Math.abs(netFlow).toLocaleString()}
                    </h3>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="p-5 border-b border-white/5 flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text" placeholder="Search category or description..."
                            className="w-full glass-input pl-12"
                            value={search} onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        {['All', 'Income', 'Expense'].map(t => (
                            <button
                                key={t}
                                onClick={() => setTypeFilter(t)}
                                className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${typeFilter === t ? 'bg-primary-500 text-white' : 'bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10'}`}
                            >{t}</button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/2">
                                {['Type', 'Category', 'Description', 'Amount', 'Branch', 'Logged By', 'Date'].map(h => (
                                    <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filtered.map((txn) => {
                                const style = TYPE_STYLES[txn.type] || TYPE_STYLES.Expense;
                                const Icon = style.icon;
                                return (
                                    <motion.tr
                                        key={txn._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-1.5 w-fit ${style.bg} ${style.text}`}>
                                                <Icon size={11} />{txn.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">{txn.category}</td>
                                        <td className="px-6 py-4 text-sm text-gray-400 max-w-[200px] truncate">{txn.description || '—'}</td>
                                        <td className={`px-6 py-4 font-black text-sm ${style.text}`}>
                                            {txn.type === 'Income' ? '+' : '-'}${txn.amount.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-xs text-gray-500">{txn.branch?.name || '—'}</td>
                                        <td className="px-6 py-4 text-xs text-gray-500">{txn.recordedBy?.name || '—'}</td>
                                        <td className="px-6 py-4 text-xs text-gray-400 font-mono">{new Date(txn.date).toLocaleDateString()}</td>
                                    </motion.tr>
                                );
                            })}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-16 text-center text-gray-500">
                                        No transactions found. Transactions are auto-logged when you record expenses or invoices.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TransactionJournal;
