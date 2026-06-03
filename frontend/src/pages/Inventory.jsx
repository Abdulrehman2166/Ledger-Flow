import React, { useState, useEffect } from 'react';
import { 
    Plus, 
    Search, 
    Package, 
    AlertTriangle, 
    Edit2, 
    Trash2,
    ArrowUpRight,
    X,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const ProductModal = ({ isOpen, onClose, onSave, product, branches }) => {
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        price: '',
        stock: '',
        category: '',
        branch: ''
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                sku: product.sku || '',
                price: product.price || '',
                stock: product.stock || '',
                category: product.category || '',
                branch: product.branch?._id || product.branch || ''
            });
        } else {
            setFormData({ name: '', sku: '', price: '', stock: '', category: '', branch: '' });
        }
    }, [product, isOpen]);

    if (!isOpen) return null;

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
            <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
            >
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <h3 className="text-xl font-bold">{product ? 'Update Asset' : 'Register New Asset'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                        <X size={20} />
                    </button>
                </div>
                
                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Asset Name</label>
                            <input required className="glass-input w-full" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">SKU / ID</label>
                            <input required className="glass-input w-full" value={formData.sku} onChange={(e) => setFormData({...formData, sku: e.target.value})} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Category</label>
                            <input required className="glass-input w-full" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Unit Price ($)</label>
                            <input required type="number" step="0.01" className="glass-input w-full" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Initial Stock</label>
                            <input required type="number" className="glass-input w-full" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} />
                        </div>
                        <div className="space-y-1 col-span-2">
                            <label className="text-[10px] uppercase font-black text-gray-500 ml-1">Assigned Branch</label>
                            <select required className="glass-input w-full" value={formData.branch} onChange={(e) => setFormData({...formData, branch: e.target.value})}>
                                <option value="">Select Branch</option>
                                {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="w-full mt-6 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20 transition-all active:scale-95">
                        {product ? 'Synchronize Asset' : 'Initialize Asset'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [productRes, branchRes] = await Promise.all([
                api.get('/products'),
                api.get('/branches')
            ]);
            setProducts(productRes.data);
            setBranches(branchRes.data);
        } catch (err) {
            toast.error('Inventory synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (formData) => {
        try {
            if (selectedProduct) {
                await api.put(`/products/${selectedProduct._id}`, formData);
                toast.success('Asset updated in database');
            } else {
                await api.post('/products', formData);
                toast.success('New asset registered');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Terminate this asset record?')) return;
        try {
            await api.delete(`/products/${id}`);
            toast.success('Asset purged from system');
            fetchData();
        } catch (err) {
            toast.error('Purge failed');
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
    const lowStockCount = products.filter(p => p.stock < 10).length;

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
                    <h2 className="text-3xl font-bold">Inventory <span className="text-gray-500">Node</span></h2>
                    <p className="text-gray-400 mt-1">Real-time asset tracking across the enterprise network.</p>
                </div>
                <button 
                    onClick={() => { setSelectedProduct(null); setIsModalOpen(true); }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-all font-semibold shadow-lg shadow-primary-500/20"
                >
                    <Plus size={20} />
                    Register Asset
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">Total Assets</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-3xl font-bold">{products.length}</h3>
                        <Package className="text-primary-500" size={24} />
                    </div>
                </div>
                <div className="glass-card p-6 border-yellow-500/20">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">Low Stock Warning</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-3xl font-bold text-yellow-500">{lowStockCount}</h3>
                        <AlertTriangle className="text-yellow-500" size={24} />
                    </div>
                </div>
                <div className="glass-card p-6 border-accent-emerald/20">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4">Cumulative Value</p>
                    <div className="flex items-end justify-between">
                        <h3 className="text-3xl font-bold text-accent-emerald">${totalValue.toLocaleString()}</h3>
                        <ArrowUpRight className="text-accent-emerald" size={24} />
                    </div>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input 
                            type="text" 
                            placeholder="Filter assets by name or SKU..."
                            className="w-full glass-input pl-12"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/2">
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Asset Details</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Category</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Valuation</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Quantum</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Branch</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredProducts.map((product) => (
                                <tr key={product._id} className="hover:bg-white/2 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-sm">{product.name}</div>
                                        <div className="text-[10px] text-gray-500 font-mono">{product.sku}</div>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-medium text-gray-400">{product.category}</td>
                                    <td className="px-6 py-4 font-black text-sm">${product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className={`font-bold text-sm ${product.stock < 10 ? 'text-yellow-500' : ''}`}>{product.stock}</span>
                                            <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full ${product.stock < 10 ? 'bg-yellow-500' : 'bg-primary-500'}`} 
                                                    style={{ width: `${Math.min((product.stock / 50) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">{product.branch?.name || 'Central'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => { setSelectedProduct(product); setIsModalOpen(true); }}
                                                className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(product._id)}
                                                className="p-2 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <ProductModal 
                        isOpen={isModalOpen} 
                        onClose={() => setIsModalOpen(false)} 
                        onSave={handleSave}
                        product={selectedProduct}
                        branches={branches}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Inventory;
