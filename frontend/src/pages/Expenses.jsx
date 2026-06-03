import React, { useState, useEffect } from 'react';
import {
    Plus, Search, CreditCard, Calendar, DollarSign, Layers,
    X, Loader2, Trash2, Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const CATEGORIES = ['Rent', 'Utilities', 'Equipment', 'Meals', 'Travel', 'Marketing', 'Maintenance', 'Other'];

const ExpenseModal = ({ isOpen, onClose, onSave, expense, branches }) => {
    const [formData, setFormData] = useState({ title: '', amount: '', category: '', description: '', branch: '' });

    useEffect(() => {
        if (expense) {
            setFormData({
                title: expense.title || '',
                amount: expense.amount || '',
                category: expense.category || '',
                description: expense.description || '',
                branch: expense.branch?._id || expense.branch || ''
            });
        } else {
            setFormData({ title: '', amount: '', category: '', description: '', branch: '' });
        }
    }, [expense, isOpen]);

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-md shadow-2xl"
            >
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold">{expense ? 'Edit Expense' : 'Log New Expense'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><X size={20} /></button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Expense Title</label>
                        <input required className="glass-input w-full" placeholder="e.g. Office Rent - June" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Amount ($)</label>
                            <input required type="number" step="0.01" className="glass-input w-full" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Category</label>
                            <select required className="glass-input w-full" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                                <option value="">Select</option>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Branch</label>
                        <select required className="glass-input w-full" value={formData.branch} onChange={(e) => setFormData({ ...formData, branch: e.target.value })}>
                            <option value="">Select Branch</option>
                            {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Description (optional)</label>
                        <input className="glass-input w-full" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <button type="submit" className="w-full mt-2 py-4 bg-accent-pink hover:opacity-90 text-white rounded-2xl font-bold shadow-lg shadow-pink-500/20 transition-all active:scale-95">
                        {expense ? 'Update Record' : 'Log Expense'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const [expRes, brRes] = await Promise.all([api.get('/expenses'), api.get('/branches')]);
            setExpenses(expRes.data);
            setBranches(brRes.data);
        } catch { toast.error('Failed to load expenses'); }
        finally { setLoading(false); }
    };

    const handleSave = async (formData) => {
        try {
            if (selected) {
                await api.put(`/expenses/${selected._id}`, formData);
                toast.success('Expense updated');
            } else {
                await api.post('/expenses', formData);
                toast.success('Expense logged & journal updated');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this expense?')) return;
        try {
            await api.delete(`/expenses/${id}`);
            toast.success('Expense removed');
            fetchData();
        } catch { toast.error('Delete failed'); }
    };

    const filtered = expenses.filter(e =>
        e.title?.toLowerCase().includes(search.toLowerCase()) ||
        e.category?.toLowerCase().includes(search.toLowerCase())
    );

    const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
    const pending = expenses.filter(e => !e.status || e.status === 'Pending');

    if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-500 animate-spin" /></div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold">Expenses <span className="text-gray-500">Tracker</span></h2>
                    <p className="text-gray-400 mt-1">Log and categorize all business expenditures.</p>
                </div>
                <button onClick={() => { setSelected(null); setIsModalOpen(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-accent-pink text-white rounded-xl hover:opacity-90 transition-all font-semibold shadow-lg shadow-pink-500/20">
                    <Plus size={20} /> Add Expense
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                    { label: 'Total Spent (MTD)', value: `$${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'text-red-400' },
                    { label: 'Total Records', value: expenses.length, color: 'text-white' },
                    { label: 'Pending Review', value: pending.length, color: 'text-yellow-500' },
                    { label: 'Categories', value: [...new Set(expenses.map(e => e.category))].length, color: 'text-primary-400' },
                ].map(stat => (
                    <div key={stat.label} className="glass-card p-5">
                        <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-2">{stat.label}</p>
                        <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="glass-card overflow-hidden">
                <div className="p-5 border-b border-white/5 flex gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input type="text" placeholder="Search expenses..." className="glass-input w-full pl-12" value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/2">
                                {['Details', 'Category', 'Branch', 'Date', 'Amount', 'Actions'].map(h => (
                                    <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filtered.map(expense => (
                                <tr key={expense._id} className="hover:bg-white/[0.03] transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-pink-500/10 text-pink-500 flex items-center justify-center shrink-0">
                                                <DollarSign size={16} />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">{expense.title}</div>
                                                {expense.description && <div className="text-[10px] text-gray-500">{expense.description}</div>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="flex items-center gap-1.5 text-sm text-gray-300">
                                            <Layers size={13} className="text-gray-500" />{expense.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs text-gray-400">{expense.branch?.name || '—'}</td>
                                    <td className="px-6 py-4 text-xs text-gray-400 font-mono">{new Date(expense.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 font-black text-red-400">-${expense.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => { setSelected(expense); setIsModalOpen(true); }} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"><Edit2 size={15} /></button>
                                            <button onClick={() => handleDelete(expense._id)} className="p-2 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr><td colSpan={6} className="px-6 py-16 text-center text-gray-500">No expenses found. Start logging costs.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && <ExpenseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} expense={selected} branches={branches} />}
            </AnimatePresence>
        </div>
    );
};

export default Expenses;
