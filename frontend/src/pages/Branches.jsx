import React, { useState, useEffect } from 'react';
import { 
    Building2, 
    MapPin, 
    Phone, 
    User, 
    ArrowRight, 
    Plus,
    X,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import TiltCard from '../components/TiltCard';

const BranchModal = ({ isOpen, onClose, onSave, branch, users }) => {
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        contact: '',
        manager: ''
    });

    useEffect(() => {
        if (branch) {
            setFormData({
                name: branch.name || '',
                location: branch.location || '',
                contact: branch.contact || '',
                manager: branch.manager?._id || branch.manager || ''
            });
        } else {
            setFormData({ name: '', location: '', contact: '', manager: '' });
        }
    }, [branch, isOpen]);

    if (!isOpen) return null;

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm perspective-2000"
        >
            <motion.div 
                initial={{ scale: 0.9, y: 20, rotateX: -20 }}
                animate={{ scale: 1, y: 0, rotateX: 0 }}
                className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl preserve-3d"
            >
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <h3 className="text-xl font-bold">{branch ? 'Update Branch' : 'Create New Branch'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                        <X size={20} />
                    </button>
                </div>
                
                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Branch Name</label>
                        <input 
                            required
                            className="glass-input w-full"
                            placeholder="e.g. London HQ"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Location</label>
                        <input 
                            required
                            className="glass-input w-full"
                            placeholder="e.g. 123 Tech Lane, London"
                            value={formData.location}
                            onChange={(e) => setFormData({...formData, location: e.target.value})}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Contact Number</label>
                        <input 
                            className="glass-input w-full"
                            placeholder="e.g. +44 20 7123 4567"
                            value={formData.contact}
                            onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-gray-500 ml-1">
                            Manager <span className="text-gray-600 normal-case tracking-normal font-medium">(optional — assign after adding employees)</span>
                        </label>
                        <select 
                            className="glass-input w-full"
                            value={formData.manager}
                            onChange={(e) => setFormData({...formData, manager: e.target.value})}
                        >
                            <option value="">No Manager Yet</option>
                            {users.map(u => (
                                <option key={u._id} value={u._id}>{u.name} ({u.role})</option>
                            ))}
                        </select>
                    </div>

                    <button 
                        type="submit"
                        className="w-full mt-6 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20 transition-all transition-transform active:scale-95"
                    >
                        {branch ? 'Save Changes' : 'Initialize Branch'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const BranchCard = ({ branch, onEdit }) => (
    <TiltCard>
        <div className="glass-card p-6 flex flex-col justify-between group h-full">
        <div>
            <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary-500/10 text-primary-500 rounded-xl">
                    <Building2 size={24} />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border bg-green-500/10 text-green-500 border-green-500/20">
                    Operational
                </span>
            </div>
            
            <h3 className="text-xl font-bold mb-1">{branch.name}</h3>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                <MapPin size={14} />
                {branch.location}
            </div>

            <div className="space-y-3 py-4 border-y border-white/5 my-4">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 flex items-center gap-2"><User size={14} /> Manager</span>
                    <span className="font-medium">{branch.manager?.name || 'Unassigned'}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 flex items-center gap-2"><Phone size={14} /> Contact</span>
                    <span className="font-medium">{branch.contact || 'N/A'}</span>
                </div>
            </div>
        </div>

        <button 
            onClick={() => onEdit(branch)}
            className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 group"
        >
            Modify Configuration
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
    </div>
    </TiltCard>
);

const Branches = () => {
    const [branches, setBranches] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBranch, setSelectedBranch] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [branchRes, userRes] = await Promise.all([
                api.get('/branches'),
                api.get('/auth/users')
            ]);
            setBranches(branchRes.data);
            setUsers(userRes.data);
        } catch (err) {
            toast.error('Failed to sync branch data');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (formData) => {
        try {
            if (selectedBranch) {
                await api.put(`/branches/${selectedBranch._id}`, formData);
                toast.success('Branch configuration updated');
            } else {
                await api.post('/branches', formData);
                toast.success('New branch initialized');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed');
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold">Branch Management</h2>
                    <p className="text-gray-400 mt-1">Monitor and configure company branch operations.</p>
                </div>
                <button 
                    onClick={() => { setSelectedBranch(null); setIsModalOpen(true); }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-all font-semibold shadow-lg shadow-primary-500/20"
                >
                    <Plus size={20} />
                    Create New Branch
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {branches.map(branch => (
                    <BranchCard 
                        key={branch._id} 
                        branch={branch} 
                        onEdit={(b) => { setSelectedBranch(b); setIsModalOpen(true); }}
                    />
                ))}
                {branches.length === 0 && (
                    <div className="col-span-full py-20 text-center glass-card border-dashed border-white/10">
                        <p className="text-gray-500 font-medium">No branches registered in the network.</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <BranchModal 
                        isOpen={isModalOpen} 
                        onClose={() => setIsModalOpen(false)} 
                        onSave={handleSave}
                        branch={selectedBranch}
                        users={users}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Branches;
