import React from 'react';
import { 
    BarChart3, 
    FileText, 
    PieChart, 
    Download, 
    Calendar,
    ArrowRight,
    TrendingUp,
    Briefcase,
    ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const ReportCard = ({ title, description, icon: Icon, color }) => (
    <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 flex flex-col justify-between group cursor-pointer"
    >
        <div>
            <div className={`p-4 rounded-2xl bg-${color}-500/10 text-${color}-500 w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <Icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
        <div className="mt-8 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Available in PDF/XLS</span>
            <button className={`p-2 rounded-lg bg-${color}-500/10 text-${color}-500 hover:bg-${color}-500 hover:text-white transition-all`}>
                <Download size={20} />
            </button>
        </div>
    </motion.div>
);

const Reports = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold">Financial Reports</h2>
                    <p className="text-gray-400 mt-1">Generated analytics and tax-ready summaries.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-semibold">
                        <Calendar size={20} />
                        Select Period
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ReportCard 
                    title="Profit & Loss" 
                    description="Comprehensive breakdown of income and expenditures for the selected period." 
                    icon={TrendingUp} 
                    color="blue" 
                />
                <ReportCard 
                    title="Expense Summary" 
                    description="Detailed categorization of all business costs with departmental breakdown." 
                    icon={PieChart} 
                    color="pink" 
                />
                <ReportCard 
                    title="Payroll Reports" 
                    description="Summary of employee compensation, bonuses, and tax deductions." 
                    icon={Briefcase} 
                    color="purple" 
                />
                <ReportCard 
                    title="Tax Compliance" 
                    description="Simplified tax calculations and VAT/GST summaries for filing." 
                    icon={ShieldCheck} 
                    color="cyan" 
                />
                <ReportCard 
                    title="Inventory Valuation" 
                    description="Current value of all stock items based on FIFO/LIFO methodology." 
                    icon={FileText} 
                    color="green" 
                />
                <ReportCard 
                    title="Audit Journal" 
                    description="Complete chronological log of all transactions with user attribution." 
                    icon={BarChart3} 
                    color="orange" 
                />
            </div>

            <div className="glass-card p-8 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 border-primary-500/10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-xl text-center md:text-left">
                        <h3 className="text-2xl font-bold mb-3">Custom Analytics Builder</h3>
                        <p className="text-gray-400">Can't find the report you need? Use our drag-and-drop analytics engine to build custom data visualizations and automated reports.</p>
                    </div>
                    <button className="px-8 py-4 bg-primary-500 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/20 whitespace-nowrap">
                        Launch Builder
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;
