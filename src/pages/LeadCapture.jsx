import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    UserPlus, Upload, Globe, Megaphone, Search as SearchIcon,
    FileText, ChevronDown, X, FileSpreadsheet, CheckCircle2,
} from 'lucide-react';

const sources = [
    { value: 'website', label: 'Website Form', icon: Globe },
    { value: 'meta', label: 'Meta Ads', icon: Megaphone },
    { value: 'google', label: 'Google Ads', icon: SearchIcon },
    { value: 'manual', label: 'Manual Entry', icon: FileText },
    { value: 'csv', label: 'CSV Upload', icon: FileSpreadsheet },
];

const budgetRanges = [
    'Under ₹10L', '₹10L - ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹5Cr', '₹5Cr+',
];

const timelines = [
    'Immediately', '1 month', '1-3 months', '3-6 months', '6-12 months', '1 year+',
];

export default function LeadCapture() {
    const navigate = useNavigate();
    const [activeSource, setActiveSource] = useState('manual');
    const [dragActive, setDragActive] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', budget: '', timeline: '', description: '', source: 'Manual Entry',
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/leads/analysis', { state: { lead: formData } });
    };

    return (
        <div className="page-container max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="page-title flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                        <UserPlus className="w-5 h-5 text-white" />
                    </div>
                    Capture New Lead
                </h1>
                <p className="page-subtitle mt-2">Enter lead details or upload data from your ad sources.</p>
            </div>

            {/* Source Selector */}
            <div className="glass-card p-5 mb-6">
                <p className="text-sm font-medium text-dark-300 mb-3">Lead Source</p>
                <div className="flex flex-wrap gap-2">
                    {sources.map(src => {
                        const Icon = src.icon;
                        const isActive = activeSource === src.value;
                        return (
                            <button
                                key={src.value}
                                onClick={() => {
                                    setActiveSource(src.value);
                                    setFormData(prev => ({ ...prev, source: src.label }));
                                }}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                                        ? 'bg-primary-500/15 text-primary-400 border border-primary-500/25 shadow-sm shadow-primary-500/10'
                                        : 'bg-dark-800/60 text-dark-400 border border-dark-700/30 hover:text-white hover:bg-dark-700/60'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {src.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* CSV Upload Zone */}
            {activeSource === 'csv' ? (
                <div className="glass-card p-8 mb-6">
                    <div
                        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300
              ${dragActive
                                ? 'border-primary-500 bg-primary-500/5'
                                : 'border-dark-600 hover:border-primary-500/40'
                            }`}
                        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto mb-4">
                            <Upload className="w-8 h-8 text-primary-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                            Drop your CSV file here
                        </h3>
                        <p className="text-sm text-dark-400 mb-4">
                            or click to browse. Supports .csv and .xlsx files up to 10MB.
                        </p>
                        <button className="btn-secondary text-sm !py-2">
                            Browse Files
                        </button>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-xs text-dark-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Required columns: Name, Email, Phone, Budget, Timeline
                    </div>
                </div>
            ) : (
                /* Lead Form */
                <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Full Name *</label>
                            <input
                                name="name" value={formData.name} onChange={handleChange}
                                className="input-field" placeholder="e.g. Rahul Mehta" required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Email Address *</label>
                            <input
                                name="email" type="email" value={formData.email} onChange={handleChange}
                                className="input-field" placeholder="e.g. rahul@company.com" required
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Phone Number</label>
                            <input
                                name="phone" value={formData.phone} onChange={handleChange}
                                className="input-field" placeholder="e.g. +91-98765-43210"
                            />
                        </div>

                        {/* Budget */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Budget Range *</label>
                            <select
                                name="budget" value={formData.budget} onChange={handleChange}
                                className="input-field appearance-none" required
                            >
                                <option value="">Select budget range</option>
                                {budgetRanges.map(b => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </select>
                        </div>

                        {/* Timeline */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Timeline *</label>
                            <select
                                name="timeline" value={formData.timeline} onChange={handleChange}
                                className="input-field appearance-none" required
                            >
                                <option value="">Select timeline</option>
                                {timelines.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        {/* Source (readonly) */}
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-1.5">Source</label>
                            <input
                                value={formData.source} readOnly
                                className="input-field bg-dark-800/40 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mt-5">
                        <label className="block text-sm font-medium text-dark-300 mb-1.5">Lead Description / Notes</label>
                        <textarea
                            name="description" value={formData.description} onChange={handleChange}
                            className="input-field min-h-[100px] resize-y"
                            placeholder="e.g. Looking for 3BHK in Dubai Marina with sea view. Ready to buy immediately..."
                            rows={4}
                        />
                    </div>

                    {/* Submit */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-dark-700/50">
                        <p className="text-xs text-dark-500">
                            Lead will be analyzed by AI upon submission
                        </p>
                        <button type="submit" className="btn-primary flex items-center gap-2">
                            Analyze with AI
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313-12.454z" />
                                <path d="M17 4a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2" />
                                <path d="M19 11h2m-1-1v2" />
                            </svg>
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
