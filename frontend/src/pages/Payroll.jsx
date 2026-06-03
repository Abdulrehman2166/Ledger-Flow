import React, { useState, useEffect } from 'react';
import {
    Users, Wallet, UserPlus, UserCircle, Briefcase,
    CheckCircle2, X, Loader2, Edit2, Trash2, FileDown, DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const EmployeeModal = ({ isOpen, onClose, onSave, employee, branches }) => {
    const [formData, setFormData] = useState({
        employeeId: '', name: '', email: '', position: '', baseSalary: '', branch: '', status: 'Active'
    });

    useEffect(() => {
        if (employee) {
            setFormData({
                employeeId: employee.employeeId || '',
                name: employee.name || '',
                email: employee.email || '',
                position: employee.position || '',
                baseSalary: employee.baseSalary || '',
                branch: employee.branch?._id || employee.branch || '',
                status: employee.status || 'Active'
            });
        } else {
            setFormData({ employeeId: '', name: '', email: '', position: '', baseSalary: '', branch: '', status: 'Active' });
        }
    }, [employee, isOpen]);

    if (!isOpen) return null;
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-md shadow-2xl">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold">{employee ? 'Update Employee' : 'Add New Employee'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl"><X size={20} /></button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Employee ID</label>
                            <input required className="glass-input w-full" placeholder="EMP-001" value={formData.employeeId} onChange={e => setFormData({ ...formData, employeeId: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Status</label>
                            <select className="glass-input w-full" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Full Name</label>
                            <input required className="glass-input w-full" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Email</label>
                            <input required type="email" className="glass-input w-full" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Position</label>
                            <input required className="glass-input w-full" value={formData.position} onChange={e => setFormData({ ...formData, position: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Base Salary ($)</label>
                            <input required type="number" className="glass-input w-full" value={formData.baseSalary} onChange={e => setFormData({ ...formData, baseSalary: e.target.value })} />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">
                                Branch <span className="text-gray-600 normal-case tracking-normal font-medium">(optional — assign later)</span>
                            </label>
                            <select className="glass-input w-full" value={formData.branch} onChange={e => setFormData({ ...formData, branch: e.target.value })}>
                                <option value="">No Branch Assigned Yet</option>
                                {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="w-full mt-2 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20 transition-all active:scale-95">
                        {employee ? 'Update Record' : 'Enroll Employee'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const PayrollModal = ({ isOpen, onClose, onProcess, employees }) => {
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const [formData, setFormData] = useState({ employeeId: '', month: MONTHS[new Date().getMonth()], year: new Date().getFullYear(), bonus: 0, deductions: 0 });

    if (!isOpen) return null;
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-md shadow-2xl">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-xl font-bold">Process Payroll</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl"><X size={20} /></button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onProcess(formData); }} className="p-6 space-y-4">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Employee</label>
                        <select required className="glass-input w-full" value={formData.employeeId} onChange={e => setFormData({ ...formData, employeeId: e.target.value })}>
                            <option value="">Select Employee</option>
                            {employees.map(e => <option key={e._id} value={e._id}>{e.name} — {e.position}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Month</label>
                            <select required className="glass-input w-full" value={formData.month} onChange={e => setFormData({ ...formData, month: e.target.value })}>
                                {MONTHS.map(m => <option key={m}>{m}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Year</label>
                            <input type="number" required className="glass-input w-full" value={formData.year} onChange={e => setFormData({ ...formData, year: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Bonus ($)</label>
                            <input type="number" className="glass-input w-full" value={formData.bonus} onChange={e => setFormData({ ...formData, bonus: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Deductions ($)</label>
                            <input type="number" className="glass-input w-full" value={formData.deductions} onChange={e => setFormData({ ...formData, deductions: e.target.value })} />
                        </div>
                    </div>
                    <button type="submit" className="w-full mt-2 py-4 bg-accent-emerald hover:opacity-90 text-white rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-all active:scale-95">
                        Disburse Salary
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const Payroll = () => {
    const [employees, setEmployees] = useState([]);
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('employees');
    const [isEmpModalOpen, setIsEmpModalOpen] = useState(false);
    const [isPayModalOpen, setIsPayModalOpen] = useState(false);
    const [selectedEmp, setSelectedEmp] = useState(null);

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const [empRes, brRes] = await Promise.all([
                api.get('/payroll/employees'),
                api.get('/branches')
            ]);
            setEmployees(empRes.data);
            setBranches(brRes.data);
        } catch { toast.error('Failed to load payroll data'); }
        finally { setLoading(false); }
    };

    const handleSaveEmployee = async (formData) => {
        try {
            if (selectedEmp) {
                await api.put(`/payroll/employees/${selectedEmp._id}`, formData);
                toast.success('Employee record updated');
            } else {
                await api.post('/payroll/employees', formData);
                toast.success('Employee enrolled successfully');
            }
            setIsEmpModalOpen(false);
            fetchData();
        } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    };

    const handleDeleteEmployee = async (id) => {
        if (!window.confirm('Remove this employee from the system?')) return;
        try {
            await api.delete(`/payroll/employees/${id}`);
            toast.success('Employee removed');
            fetchData();
        } catch { toast.error('Failed'); }
    };

    const handleProcessPayroll = async (formData) => {
        try {
            await api.post('/payroll/process', formData);
            toast.success('Payroll disbursed successfully');
            setIsPayModalOpen(false);
        } catch (err) { toast.error(err.response?.data?.message || 'Payroll processing failed'); }
    };

    const totalPayroll = employees.filter(e => e.status === 'Active').reduce((s, e) => s + e.baseSalary, 0);

    if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-500 animate-spin" /></div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold">Payroll <span className="text-gray-500">&amp; Employees</span></h2>
                    <p className="text-gray-400 mt-1">Manage workforce, salaries, and disbursements.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setIsPayModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-accent-emerald text-white rounded-xl hover:opacity-90 transition-all font-semibold shadow-lg shadow-emerald-500/20">
                        <DollarSign size={20} /> Process Payroll
                    </button>
                    <button onClick={() => { setSelectedEmp(null); setIsEmpModalOpen(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-all font-semibold shadow-lg shadow-primary-500/20">
                        <UserPlus size={20} /> New Employee
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-primary-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary-500/10 text-primary-500 rounded-xl"><Wallet size={24} /></div>
                        <div>
                            <p className="text-gray-400 text-sm">Monthly Payroll Liability</p>
                            <h3 className="text-2xl font-bold">${totalPayroll.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-accent-purple">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-accent-purple/10 text-accent-purple rounded-xl"><Users size={24} /></div>
                        <div>
                            <p className="text-gray-400 text-sm">Total Enrolled</p>
                            <h3 className="text-2xl font-bold">{employees.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-green-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500/10 text-green-500 rounded-xl"><CheckCircle2 size={24} /></div>
                        <div>
                            <p className="text-gray-400 text-sm">Active Employees</p>
                            <h3 className="text-2xl font-bold text-green-500">{employees.filter(e => e.status === 'Active').length}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass-card">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-lg font-bold">Employee Directory</h3>
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">{employees.length} records</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/2">
                                {['Employee', 'Position', 'Branch', 'Base Salary', 'Status', 'Actions'].map(h => (
                                    <th key={h} className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {employees.map(emp => (
                                <tr key={emp._id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-500/10 text-primary-400 flex items-center justify-center font-bold text-sm shrink-0">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">{emp.name}</div>
                                                <div className="text-[10px] text-gray-500 font-mono">{emp.employeeId}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-300 flex items-center gap-1.5 mt-4"><Briefcase size={13} className="text-gray-500" />{emp.position}</td>
                                    <td className="px-6 py-4 text-sm text-gray-400">{emp.branch?.name || '—'}</td>
                                    <td className="px-6 py-4 font-black text-sm">${emp.baseSalary.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${emp.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => { setSelectedEmp(emp); setIsEmpModalOpen(true); }} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"><Edit2 size={15} /></button>
                                            <button onClick={() => handleDeleteEmployee(emp._id)} className="p-2 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {employees.length === 0 && (
                                <tr><td colSpan={6} className="px-6 py-16 text-center text-gray-500">No employees enrolled. Click "New Employee" to add one.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isEmpModalOpen && <EmployeeModal isOpen={isEmpModalOpen} onClose={() => setIsEmpModalOpen(false)} onSave={handleSaveEmployee} employee={selectedEmp} branches={branches} />}
                {isPayModalOpen && <PayrollModal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} onProcess={handleProcessPayroll} employees={employees} />}
            </AnimatePresence>
        </div>
    );
};

export default Payroll;
