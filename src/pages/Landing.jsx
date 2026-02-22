import { Link } from 'react-router-dom';
import {
    Sparkles, Brain, BarChart3, Zap, ArrowRight, CheckCircle2, Target,
    TrendingUp, Clock, Users, ChevronRight, Star, Shield, Globe,
} from 'lucide-react';

const features = [
    { icon: Brain, title: 'AI-Powered Scoring', description: 'GPT-based intent analysis combined with rule-based scoring for accurate lead qualification.', color: 'from-indigo-500 to-purple-600' },
    { icon: Target, title: 'Smart Categorization', description: 'Automatically classify leads as Hot, Warm, or Cold based on multi-factor analysis.', color: 'from-rose-500 to-pink-600' },
    { icon: Zap, title: 'Instant Automation', description: 'Auto-assign leads, send alerts via Slack/WhatsApp, and trigger CRM workflows.', color: 'from-amber-500 to-orange-600' },
    { icon: BarChart3, title: 'Real-time Analytics', description: 'Live dashboard with conversion metrics, source comparison, and team performance.', color: 'from-emerald-500 to-teal-600' },
];

const workflow = [
    { step: '01', title: 'Lead Captured', description: 'From Meta Ads, Google Ads, website forms, or manual entry', icon: Users },
    { step: '02', title: 'AI Analyzes', description: 'Budget, urgency, intent, and location scored in real-time', icon: Brain },
    { step: '03', title: 'Score & Categorize', description: 'Lead gets 0-100 score and Hot/Warm/Cold category', icon: Target },
    { step: '04', title: 'Auto-Action', description: 'Assign agent, send alerts, update CRM automatically', icon: Zap },
];

const stats = [
    { value: '94%', label: 'Accuracy Rate' },
    { value: '3x', label: 'Faster Response' },
    { value: '47%', label: 'More Conversions' },
    { value: '500+', label: 'Leads/Month' },
];

export default function Landing() {
    return (
        <div className="min-h-screen bg-dark-950 overflow-hidden">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12 bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">
                        Lead<span className="text-primary-400">AI</span>
                    </span>
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <a href="#features" className="text-sm text-dark-300 hover:text-white transition-colors">Features</a>
                    <a href="#how-it-works" className="text-sm text-dark-300 hover:text-white transition-colors">How It Works</a>
                    <a href="#pricing" className="text-sm text-dark-300 hover:text-white transition-colors">Pricing</a>
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/login" className="text-sm text-dark-300 hover:text-white transition-colors hidden sm:block">
                        Login
                    </Link>
                    <Link to="/login" className="btn-primary text-sm !py-2 !px-4">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6 md:px-12 bg-mesh">
                {/* Glow Effects */}
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-5xl mx-auto text-center relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8 animate-fade-in">
                        <Star className="w-3.5 h-3.5 text-primary-400" />
                        <span className="text-xs font-medium text-primary-300">AI-Powered Lead Intelligence</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
                        Qualify Leads with{' '}
                        <span className="gradient-text">Artificial Intelligence</span>
                    </h1>
                    <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
                        Score, categorize, and automate your entire lead pipeline. Focus on
                        high-quality prospects. Close more deals. Reduce sales waste by 60%.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
                        <Link to="/leads/capture" className="btn-primary flex items-center gap-2 text-base">
                            Start Qualifying Leads
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link to="/dashboard" className="btn-secondary flex items-center gap-2 text-base">
                            View Dashboard Demo
                        </Link>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 animate-fade-in" style={{ animationDelay: '400ms' }}>
                        {stats.map((stat, i) => (
                            <div key={i} className="glass-card !rounded-2xl p-4 md:p-5">
                                <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                                <p className="text-xs md:text-sm text-dark-400 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-20 md:py-28 px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">Features</p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Everything You Need to Convert Faster
                        </h2>
                        <p className="text-dark-400 max-w-xl mx-auto">
                            A complete AI engine for your sales pipeline — from capture to close.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {features.map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <div key={i} className="glass-card p-6 md:p-8 group">
                                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                                    <p className="text-dark-400 leading-relaxed">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 md:py-28 px-6 md:px-12 bg-dark-900/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">How It Works</p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Lead to Action in 4 Steps
                        </h2>
                        <p className="text-dark-400 max-w-xl mx-auto">
                            From the moment a lead comes in to automated action — all in seconds.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {workflow.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <div key={i} className="relative group">
                                    <div className="glass-card p-6 text-center h-full">
                                        <span className="text-5xl font-black text-dark-800 group-hover:text-primary-500/20 transition-colors">{step.step}</span>
                                        <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto my-4">
                                            <Icon className="w-6 h-6 text-primary-400" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                                        <p className="text-sm text-dark-400">{step.description}</p>
                                    </div>
                                    {i < 3 && (
                                        <ChevronRight className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 text-dark-600 -translate-y-1/2 z-10" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 md:py-28 px-6 md:px-12">
                <div className="max-w-4xl mx-auto text-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-purple-600/10 to-pink-500/10 rounded-3xl blur-xl" />
                    <div className="relative glass-card !rounded-3xl p-8 md:p-16">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-500/30">
                            <Sparkles className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to 3x Your Conversions?
                        </h2>
                        <p className="text-dark-400 max-w-lg mx-auto mb-8">
                            Stop wasting time on cold leads. Let AI identify your highest-value
                            prospects and automate your pipeline today.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/leads/capture" className="btn-primary flex items-center gap-2 text-base">
                                Start Free Trial
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/dashboard" className="btn-secondary flex items-center gap-2 text-base">
                                <BarChart3 className="w-5 h-5" />
                                See Live Demo
                            </Link>
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-8 text-sm text-dark-400">
                            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> No credit card</span>
                            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> SOC 2 Compliant</span>
                            <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-emerald-400" /> Works globally</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 md:px-12 border-t border-dark-800/50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-semibold text-white">LeadAI</span>
                    </div>
                    <p className="text-xs text-dark-500">© 2026 LeadAI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
