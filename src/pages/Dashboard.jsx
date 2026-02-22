import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Flame, Clock, Zap, ArrowUpRight, Target, Activity, Volume2 } from 'lucide-react';
import { mockLeads, dashboardStats, sourceStats } from '../data/mockData';
import { speak, stop } from '../utils/elevenlabs';

const kpiCards = [
    { title: 'Total Leads', value: dashboardStats.totalLeads, change: '+21%', icon: Users, color: 'from-indigo-500 to-purple-600' },
    { title: 'Hot Leads', value: dashboardStats.hotLeads, change: '+34%', icon: Flame, color: 'from-rose-500 to-red-600' },
    { title: 'Conversion Rate', value: `${dashboardStats.conversionRate}%`, change: '+5.2%', icon: Target, color: 'from-emerald-500 to-teal-600' },
    { title: 'Avg Response', value: dashboardStats.avgResponseTime, change: '-3 min', icon: Clock, color: 'from-amber-500 to-orange-600' },
];

function getTimeGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
}

export default function Dashboard() {
    const hotPct = Math.round((dashboardStats.hotLeads / dashboardStats.totalLeads) * 100);
    const warmPct = Math.round((dashboardStats.warmLeads / dashboardStats.totalLeads) * 100);
    const coldPct = Math.round((dashboardStats.coldLeads / dashboardStats.totalLeads) * 100);
    const greeting = getTimeGreeting();
    const [speaking, setSpeaking] = useState(false);

    useEffect(() => {
        // Only greet once per browser session
        if (sessionStorage.getItem('leadai_greeted')) return;

        const timer = setTimeout(() => {
            sessionStorage.setItem('leadai_greeted', 'true');
            speak(
                `${greeting} Zia! Welcome back to your dashboard. You have ${dashboardStats.hotLeads} hot leads and a ${dashboardStats.conversionRate}% conversion rate today.`,
                {
                    onStart: () => setSpeaking(true),
                    onEnd: () => setSpeaking(false),
                }
            );
        }, 800);

        return () => { clearTimeout(timer); stop(); };
    }, []);

    return (
        <div className="page-container">
            {/* Greeting Banner */}
            <div className="glass-card p-5 mb-6 flex items-center justify-between animate-fade-in">
                <div>
                    <h2 className="text-xl font-bold text-white">{greeting}, <span className="gradient-text">Zia</span>! 👋</h2>
                    <p className="text-sm text-dark-400 mt-0.5">Here's what's happening with your leads today.</p>
                </div>
                <div className="flex items-center gap-2">
                    {speaking && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 animate-fade-in">
                            <Volume2 className="w-4 h-4 text-primary-400 animate-pulse" />
                            <div className="flex items-center gap-0.5">
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="w-[2px] rounded-full bg-primary-400 animate-pulse" style={{ height: `${6 + Math.random() * 10}px`, animationDelay: `${i * 100}ms` }} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="page-title flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                            <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        Dashboard
                    </h1>
                    <p className="page-subtitle mt-2">Real-time overview of your lead pipeline.</p>
                </div>
                <select className="input-field !w-auto text-sm !py-2">
                    <option>Last 7 days</option><option>Last 30 days</option><option>All time</option>
                </select>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {kpiCards.map((card, i) => {
                    const Icon = card.icon;
                    return (
                        <div key={i} className="glass-card p-5 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="flex items-center justify-between mb-3">
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                                    <ArrowUpRight className="w-3.5 h-3.5" />{card.change}
                                </span>
                            </div>
                            <p className="text-2xl font-bold text-white">{card.value}</p>
                            <p className="text-xs text-dark-400 mt-1">{card.title}</p>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
                {/* Lead Distribution Donut */}
                <div className="glass-card p-6">
                    <h3 className="section-title flex items-center gap-2"><Activity className="w-4 h-4 text-primary-400" /> Distribution</h3>
                    <div className="flex items-center justify-center my-6">
                        <div className="relative w-40 h-40">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(51,65,85,0.3)" strokeWidth="12" />
                                <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" strokeWidth="12" strokeDasharray={`${hotPct * 2.51} ${251.2 - hotPct * 2.51}`} strokeDashoffset="0" strokeLinecap="round" />
                                <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="12" strokeDasharray={`${warmPct * 2.51} ${251.2 - warmPct * 2.51}`} strokeDashoffset={`${-(hotPct * 2.51)}`} strokeLinecap="round" />
                                <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="12" strokeDasharray={`${coldPct * 2.51} ${251.2 - coldPct * 2.51}`} strokeDashoffset={`${-((hotPct + warmPct) * 2.51)}`} strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-white">{dashboardStats.totalLeads}</span>
                                <span className="text-[10px] text-dark-400">Total</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2.5">
                        {[{ l: 'Hot', c: dashboardStats.hotLeads, p: hotPct, bg: 'bg-red-500', t: 'text-red-400' }, { l: 'Warm', c: dashboardStats.warmLeads, p: warmPct, bg: 'bg-amber-500', t: 'text-amber-400' }, { l: 'Cold', c: dashboardStats.coldLeads, p: coldPct, bg: 'bg-blue-500', t: 'text-blue-400' }].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className={`w-3 h-3 rounded-full ${item.bg}`} />
                                <span className="text-sm text-dark-300 flex-1">{item.l}</span>
                                <span className="text-sm font-semibold text-white">{item.c}</span>
                                <span className={`text-xs font-medium ${item.t}`}>{item.p}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Source Comparison */}
                <div className="glass-card p-6 lg:col-span-2">
                    <h3 className="section-title flex items-center gap-2"><BarChart3 className="w-4 h-4 text-primary-400" /> Source Performance</h3>
                    <div className="space-y-4 mt-4">
                        {sourceStats.map((src, i) => (
                            <div key={i}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-sm font-medium text-dark-200">{src.name}</span>
                                    <div className="flex items-center gap-3 text-xs">
                                        <span className="text-dark-400">{src.leads} leads</span>
                                        <span className="text-red-400 font-semibold">{src.hot} hot</span>
                                    </div>
                                </div>
                                <div className="w-full h-3 rounded-full bg-dark-800 overflow-hidden">
                                    <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-1000" style={{ width: `${src.percentage}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Hot Leads Table */}
            <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="section-title !mb-0 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-400" /> Recent Hot Leads</h3>
                    <a href="/leads" className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">View all <ArrowUpRight className="w-3.5 h-3.5" /></a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead><tr className="border-b border-dark-700/50">
                            {['Name', 'Score', 'Source', 'Budget', 'Status'].map(h => <th key={h} className={`text-left py-3 px-3 text-xs font-semibold text-dark-400 uppercase tracking-wider ${h === 'Source' || h === 'Budget' ? 'hidden sm:table-cell' : ''}`}>{h}</th>)}
                        </tr></thead>
                        <tbody>
                            {mockLeads.filter(l => l.score >= 75).slice(0, 5).map(lead => (
                                <tr key={lead.id} className="border-b border-dark-800/50 hover:bg-dark-800/30 transition-colors">
                                    <td className="py-3 px-3"><p className="font-medium text-white">{lead.name}</p><p className="text-xs text-dark-500">{lead.email}</p></td>
                                    <td className="py-3 px-3"><span className="badge-hot">{lead.score}</span></td>
                                    <td className="py-3 px-3 text-dark-300 hidden sm:table-cell">{lead.source}</td>
                                    <td className="py-3 px-3 text-dark-300 hidden sm:table-cell">{lead.budget}</td>
                                    <td className="py-3 px-3"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">{lead.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
