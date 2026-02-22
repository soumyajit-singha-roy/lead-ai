import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
    Brain, TrendingUp, User, Phone, Mail, Calendar,
    DollarSign, MapPin, Zap, ArrowRight, CheckCircle2,
    AlertTriangle, Clock, MessageSquare, Database, Sparkles,
} from 'lucide-react';

// Simulated AI analysis based on form data or defaults
function analyzeFromForm(lead) {
    let score = 0;
    const reasoning = {};

    // Budget scoring
    if (lead?.budget?.includes('5Cr') || lead?.budget?.includes('5,000,000')) { reasoning.budget = 30; }
    else if (lead?.budget?.includes('1Cr') || lead?.budget?.includes('3,000,000')) { reasoning.budget = 25; }
    else if (lead?.budget?.includes('50L')) { reasoning.budget = 18; }
    else if (lead?.budget?.includes('10L')) { reasoning.budget = 12; }
    else { reasoning.budget = 8; }

    // Urgency scoring
    if (lead?.timeline === 'Immediately' || lead?.timeline === '1 month') { reasoning.urgency = 25; }
    else if (lead?.timeline === '1-3 months') { reasoning.urgency = 18; }
    else if (lead?.timeline === '3-6 months') { reasoning.urgency = 12; }
    else { reasoning.urgency = 6; }

    // Intent clarity
    const desc = lead?.description?.toLowerCase() || '';
    if (desc.includes('ready') || desc.includes('asap') || desc.includes('immediately') || desc.includes('cash')) { reasoning.intent = 20; }
    else if (desc.includes('looking') || desc.includes('interested') || desc.includes('need')) { reasoning.intent = 14; }
    else if (desc.length > 30) { reasoning.intent = 10; }
    else { reasoning.intent = 5; }

    // Location / Source
    if (lead?.source === 'Referral') { reasoning.source = 15; }
    else if (lead?.source === 'Google Ads') { reasoning.source = 12; }
    else if (lead?.source === 'Meta Ads') { reasoning.source = 10; }
    else { reasoning.source = 7; }

    score = reasoning.budget + reasoning.urgency + reasoning.intent + reasoning.source;

    let category = 'Cold';
    if (score >= 75) category = 'Hot';
    else if (score >= 45) category = 'Warm';

    return { score, category, reasoning };
}

const defaultLead = {
    name: 'Rahul Mehta', email: 'rahul@realty.ae', phone: '+971-50-123-4567',
    budget: '₹1Cr - ₹5Cr', timeline: '1 month', source: 'Meta Ads',
    description: 'Looking for 3BHK in Dubai Marina with sea view. Ready to buy immediately.',
};

export default function AIAnalysis() {
    const location = useLocation();
    const lead = location.state?.lead || defaultLead;
    const analysis = analyzeFromForm(lead);

    const [animatedScore, setAnimatedScore] = useState(0);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        let start = 0;
        const duration = 1500;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = analysis.score / steps;
        const timer = setInterval(() => {
            start += increment;
            if (start >= analysis.score) {
                setAnimatedScore(analysis.score);
                clearInterval(timer);
            } else {
                setAnimatedScore(Math.round(start));
            }
        }, stepTime);
        setTimeout(() => setShowDetails(true), 800);
        return () => clearInterval(timer);
    }, [analysis.score]);

    const scoreColor = analysis.score >= 75 ? '#ef4444' : analysis.score >= 45 ? '#f59e0b' : '#3b82f6';
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (animatedScore / 100) * circumference;

    const actions = analysis.score >= 75
        ? ['Call within 5 minutes', 'Assign senior closer', 'Send property brochure', 'Create CRM entry']
        : analysis.score >= 45
            ? ['Schedule follow-up call', 'Send comparison sheet', 'Add to nurture sequence', 'Email market report']
            : ['Add to newsletter', 'Low-priority follow-up', 'Auto nurture campaign', 'No direct outreach needed'];

    return (
        <div className="page-container max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="page-title flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center animate-pulse-glow">
                        <Brain className="w-5 h-5 text-white" />
                    </div>
                    AI Analysis Result
                </h1>
                <p className="page-subtitle mt-2">Real-time intelligent lead scoring and action recommendation.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Score Circle */}
                <div className="glass-card p-8 flex flex-col items-center justify-center">
                    <p className="text-sm font-medium text-dark-400 mb-4">Lead Score</p>
                    <div className="relative w-40 h-40">
                        <svg className="w-40 h-40 -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(51,65,85,0.3)" strokeWidth="8" />
                            <circle
                                cx="50" cy="50" r="45" fill="none"
                                stroke={scoreColor}
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                style={{ transition: 'stroke-dashoffset 1.5s ease-out', filter: `drop-shadow(0 0 8px ${scoreColor}40)` }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-white">{animatedScore}</span>
                            <span className="text-xs text-dark-400">out of 100</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold border
              ${analysis.category === 'Hot' ? 'bg-red-500/15 text-red-400 border-red-500/25' :
                                analysis.category === 'Warm' ? 'bg-amber-500/15 text-amber-400 border-amber-500/25' :
                                    'bg-blue-500/15 text-blue-400 border-blue-500/25'}`}>
                            🔥 {analysis.category.toUpperCase()} LEAD
                        </span>
                    </div>
                </div>

                {/* Lead Info */}
                <div className="glass-card p-6">
                    <h3 className="section-title flex items-center gap-2">
                        <User className="w-4 h-4 text-primary-400" /> Lead Details
                    </h3>
                    <div className="space-y-3">
                        {[
                            { icon: User, label: 'Name', value: lead.name },
                            { icon: Mail, label: 'Email', value: lead.email },
                            { icon: Phone, label: 'Phone', value: lead.phone },
                            { icon: DollarSign, label: 'Budget', value: lead.budget },
                            { icon: Clock, label: 'Timeline', value: lead.timeline },
                            { icon: MapPin, label: 'Source', value: lead.source },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm">
                                <item.icon className="w-4 h-4 text-dark-500 flex-shrink-0" />
                                <span className="text-dark-400 w-16">{item.label}</span>
                                <span className="text-dark-200 font-medium truncate">{item.value || '—'}</span>
                            </div>
                        ))}
                    </div>
                    {lead.description && (
                        <div className="mt-4 pt-4 border-t border-dark-700/50">
                            <p className="text-xs font-medium text-dark-400 mb-1">Notes</p>
                            <p className="text-sm text-dark-300 leading-relaxed">{lead.description}</p>
                        </div>
                    )}
                </div>

                {/* Recommended Actions */}
                <div className="glass-card p-6">
                    <h3 className="section-title flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" /> Recommended Actions
                    </h3>
                    <div className="space-y-2.5">
                        {actions.map((action, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-dark-800/50 border border-dark-700/30 hover:border-primary-500/20 transition-colors">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-dark-200">{action}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2 mt-5">
                        <Link to="/leads" className="btn-primary text-sm flex-1 text-center !py-2.5">
                            View All Leads
                        </Link>
                        <Link to="/leads/capture" className="btn-secondary text-sm flex-1 text-center !py-2.5">
                            New Lead
                        </Link>
                    </div>
                </div>
            </div>

            {/* Score Breakdown */}
            <div className={`glass-card p-6 mt-6 transition-all duration-700 ${showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <h3 className="section-title flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary-400" /> AI Scoring Breakdown
                </h3>
                <p className="text-xs text-dark-500 mb-5">
                    Powered by hybrid model: Rule-Based Scoring + GPT Intent Analysis
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Budget Alignment', value: analysis.reasoning.budget, max: 30, color: 'bg-emerald-500', desc: lead.budget || 'Not specified' },
                        { label: 'Urgency Level', value: analysis.reasoning.urgency, max: 25, color: 'bg-amber-500', desc: lead.timeline || 'Not specified' },
                        { label: 'Intent Clarity', value: analysis.reasoning.intent, max: 20, color: 'bg-purple-500', desc: 'Based on description analysis' },
                        { label: 'Source Quality', value: analysis.reasoning.source, max: 15, color: 'bg-blue-500', desc: lead.source || 'Unknown' },
                    ].map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-dark-800/40 border border-dark-700/30">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-dark-300">{item.label}</span>
                                <span className="text-sm font-bold text-white">+{item.value}</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-dark-700 overflow-hidden mb-2">
                                <div
                                    className={`h-full rounded-full ${item.color} transition-all duration-1000`}
                                    style={{ width: `${(item.value / item.max) * 100}%` }}
                                />
                            </div>
                            <p className="text-[11px] text-dark-500 truncate">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* AI Prompt Preview */}
                <div className="mt-6 p-4 rounded-xl bg-dark-800/60 border border-dark-700/30">
                    <p className="text-xs font-medium text-dark-400 mb-2 flex items-center gap-1.5">
                        <Brain className="w-3.5 h-3.5" /> AI Prompt Used
                    </p>
                    <p className="text-xs text-dark-500 font-mono leading-relaxed">
                        "Analyze the following lead and score from 0–100 based on urgency, budget alignment, clarity of intent, and purchase likelihood. Provide category (Hot/Warm/Cold) and recommended next action."
                    </p>
                </div>
            </div>
        </div>
    );
}
