import React, { useState, useEffect } from 'react';
import { Bell, X, Info, CheckCircle, AlertTriangle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';

const NotificationPanel = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) fetchNotifications();
    }, [isOpen]);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const res = await api.get('/enterprise/notifications');
            setNotifications(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.put(`/enterprise/notifications/${id}/read`);
            setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
        } catch (err) {
            console.error(err);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'Success': return <CheckCircle className="text-emerald-500" size={16} />;
            case 'Warning': return <AlertTriangle className="text-orange-500" size={16} />;
            case 'Alert': return <AlertCircle className="text-red-500" size={16} />;
            case 'Anomaly': return <AlertCircle className="text-accent-pink" size={16} />;
            default: return <Info className="text-primary-500" size={16} />;
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="relative">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2.5 bg-white/5 rounded-xl border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-4 h-4 bg-primary-500 text-white text-[8px] font-black rounded-full border-2 border-dark-900 flex items-center justify-center">
                        {unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-50" onClick={() => setIsOpen(false)} />
                        <motion.div 
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 mt-4 w-96 glass-card overflow-hidden z-[60] shadow-2xl"
                        >
                            <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                                <h3 className="font-bold">Notifications</h3>
                                <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white">
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="max-h-[400px] overflow-y-auto">
                                {loading ? (
                                    <div className="py-20 flex justify-center">
                                        <Loader2 className="animate-spin text-primary-500" />
                                    </div>
                                ) : notifications.length > 0 ? (
                                    notifications.map((n) => (
                                        <div 
                                            key={n._id}
                                            onClick={() => markAsRead(n._id)}
                                            className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/[0.02] transition-colors flex gap-4 ${n.read ? 'opacity-60' : 'bg-primary-500/[0.02]'}`}
                                        >
                                            <div className="mt-1">{getIcon(n.type)}</div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm font-bold truncate">{n.title}</h4>
                                                <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{n.message}</p>
                                                <p className="text-[10px] text-gray-600 font-bold uppercase mt-2">
                                                    {new Date(n.timestamp).toLocaleString()}
                                                </p>
                                            </div>
                                            {!n.read && <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0" />}
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-12 text-center text-gray-500 italic text-sm">
                                        No notifications yet
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationPanel;
