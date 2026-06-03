import React, { useState, useEffect } from 'react';
import {
    Plus, Search, Filter, Download, Eye, Trash2,
    CheckCircle2, Clock, AlertCircle, FileText, X, Loader2, Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import PageShell, { PageHeader, PageLoader, AnimatedPanel } from '../components/PageShell';
import { modalBackdrop, modalPanel } from '../motion/presets';
import { toast } from 'react-hot-toast';

const STATUS_STYLES = {
    Paid: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20',
    Unpaid: 'bg-red-500/10 text-red-500 border-red-500/20',
    Partial: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Cancelled: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
};
const STATUS_ICONS = { Paid: CheckCircle2, Unpaid: AlertCircle, Partial: Clock, Cancelled: AlertCircle };

const InvoiceModal = ({ isOpen, onClose, onSave, invoice, branches }) => {
    const [formData, setFormData] = useState({
        invoiceNumber: '', customerName: '', customerEmail: '',
        subTotal: '', tax: 0, discount: 0, totalAmount: '',
        status: 'Unpaid', branch: ''
    });

    useEffect(() => {
        if (invoice) {
            setFormData({
                invoiceNumber: invoice.invoiceNumber || '',
                customerName: invoice.customerName || '',
                customerEmail: invoice.customerEmail || '',
                subTotal: invoice.subTotal || '',
                tax: invoice.tax || 0,
                discount: invoice.discount || 0,
                totalAmount: invoice.totalAmount || '',
                status: invoice.status || 'Unpaid',
                branch: invoice.branch?._id || invoice.branch || ''
            });
        } else {
            const num = `INV-${Date.now().toString().slice(-5)}`;
            setFormData({ invoiceNumber: num, customerName: '', customerEmail: '', subTotal: '', tax: 0, discount: 0, totalAmount: '', status: 'Unpaid', branch: '' });
        }
    }, [invoice, isOpen]);

    const handleAmountChange = (field, value) => {
        const updated = { ...formData, [field]: parseFloat(value) || 0 };
        updated.totalAmount = (parseFloat(updated.subTotal) || 0) + (parseFloat(updated.tax) || 0) - (parseFloat(updated.discount) || 0);
        setFormData(updated);
    };

    if (!isOpen) return null;
    return (
        <motion.div variants={modalBackdrop} initial="hidden" animate="visible" exit="exit"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div variants={modalPanel} initial="hidden" animate="visible" exit="exit"
                className="bg-charcoal-900 border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-white/5 flex justify-between items-center sticky top-0 bg-dark-900 z-10">
                    <h3 className="text-xl font-bold">{invoice ? 'Edit Invoice' : 'Create Invoice'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl"><X size={20} /></button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Invoice #</label>
                            <input required className="glass-input w-full" value={formData.invoiceNumber} onChange={e => setFormData({ ...formData, invoiceNumber: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Status</label>
                            <select className="glass-input w-full" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                {['Unpaid', 'Partial', 'Paid', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Client Name</label>
                            <input required className="glass-input w-full" value={formData.customerName} onChange={e => setFormData({ ...formData, customerName: e.target.value })} />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Client Email</label>
                            <input type="email" className="glass-input w-full" value={formData.customerEmail} onChange={e => setFormData({ ...formData, customerEmail: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Sub-Total ($)</label>
                            <input required type="number" step="0.01" className="glass-input w-full" value={formData.subTotal} onChange={e => handleAmountChange('subTotal', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Tax ($)</label>
                            <input type="number" step="0.01" className="glass-input w-full" value={formData.tax} onChange={e => handleAmountChange('tax', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Discount ($)</label>
                            <input type="number" step="0.01" className="glass-input w-full" value={formData.discount} onChange={e => handleAmountChange('discount', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Total ($)</label>
                            <input required type="number" step="0.01" className="glass-input w-full bg-white/2" value={formData.totalAmount} onChange={e => setFormData({ ...formData, totalAmount: e.target.value })} />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Branch</label>
                            <select className="glass-input w-full" value={formData.branch} onChange={e => setFormData({ ...formData, branch: e.target.value })}>
                                <option value="">Select Branch</option>
                                {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="w-full mt-2 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20 transition-all active:scale-95">
                        {invoice ? 'Update Invoice' : 'Generate Invoice'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const [invRes, brRes] = await Promise.all([api.get('/invoices'), api.get('/branches')]);
            setInvoices(invRes.data);
            setBranches(brRes.data);
        } catch { toast.error('Failed to load invoices'); }
        finally { setLoading(false); }
    };

    const handleSave = async (formData) => {
        try {
            if (selected) {
                await api.put(`/invoices/${selected._id}`, formData);
                toast.success('Invoice updated');
            } else {
                await api.post('/invoices', formData);
                toast.success('Invoice generated');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Void this invoice?')) return;
        try {
            await api.delete(`/invoices/${id}`);
            toast.success('Invoice voided');
            fetchData();
        } catch { toast.error('Failed'); }
    };

    const filtered = invoices.filter(inv => {
        const matchSearch = inv.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
            inv.customerName?.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'All' || inv.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const totalReceivable = invoices.filter(i => i.status !== 'Cancelled').reduce((s, i) => s + i.totalAmount, 0);
    const settled = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.totalAmount, 0);
    const outstanding = invoices.filter(i => i.status === 'Unpaid').reduce((s, i) => s + i.totalAmount, 0);

    if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-500 animate-spin" /></div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter">Invoice <span className="text-gray-500">Registry</span></h2>
                    <p className="text-gray-400 mt-2">Manage and generate professional financial instruments.</p>
                </div>
                <button onClick={() => { setSelected(null); setIsModalOpen(true); }}
                    className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-2xl hover:bg-primary-600 transition-all font-black uppercase tracking-widest text-xs shadow-xl shadow-primary-500/20 group">
                    <Plus size={18} className="group-hover:rotate-90 transition-transform" /> New Invoice
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-primary-500">
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Total Receivables</p>
                    <h3 className="text-2xl font-bold mt-1">${totalReceivable.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-accent-emerald">
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Settled</p>
                    <h3 className="text-2xl font-bold mt-1 text-accent-emerald">${settled.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-red-500">
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Outstanding</p>
                    <h3 className="text-2xl font-bold mt-1 text-red-400">${outstanding.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
                </div>
            </div>

            <div className="glass-card overflow-hidden border border-white/5">
                <div className="p-6 border-b border-white/5 flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input type="text" placeholder="Filter by invoice # or client..." className="w-full glass-input pl-12"
                            value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {['All', 'Paid', 'Unpaid', 'Partial', 'Cancelled'].map(s => (
                            <button key={s} onClick={() => setStatusFilter(s)}
                                className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${statusFilter === s ? 'bg-primary-500 text-white' : 'bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10'}`}
                            >{s}</button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/[0.02]">
                                {['Invoice #', 'Client', 'Branch', 'Date', 'Amount', 'Status', ''].map(h => (
                                    <th key={h} className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            <AnimatePresence>
                                {filtered.map((invoice, i) => {
                                    const Icon = STATUS_ICONS[invoice.status] || AlertCircle;
                                    return (
                                        <motion.tr key={invoice._id}
                                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04 }}
                                            className="hover:bg-white/[0.03] transition-colors group">
                                            <td className="px-8 py-5 font-black text-primary-500 text-sm tracking-tighter">{invoice.invoiceNumber}</td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary-500/30 transition-colors">
                                                        <FileText size={15} className="text-gray-400" />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-sm">{invoice.customerName}</div>
                                                        {invoice.customerEmail && <div className="text-[10px] text-gray-500">{invoice.customerEmail}</div>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-xs text-gray-500">{invoice.branch?.name || '—'}</td>
                                            <td className="px-8 py-5 text-xs text-gray-400 font-mono">{new Date(invoice.date).toLocaleDateString()}</td>
                                            <td className="px-8 py-5 font-black text-sm">${invoice.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                            <td className="px-8 py-5">
                                                <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit ${STATUS_STYLES[invoice.status]}`}>
                                                    <Icon size={11} />{invoice.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => { setSelected(invoice); setIsModalOpen(true); }} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"><Edit2 size={15} /></button>
                                                    <button onClick={() => handleDelete(invoice._id)} className="p-2 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                            {filtered.length === 0 && (
                                <tr><td colSpan={7} className="px-8 py-16 text-center text-gray-500">No invoices found. Generate your first invoice.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && <InvoiceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} invoice={selected} branches={branches} />}
            </AnimatePresence>
        </div>
    );
};

export default Invoices;
