import { useState } from 'react';
import { Settings, Zap, MessageSquare, Phone, Mail, Database, Brain, Save, RotateCcw, Sliders, CheckCircle2 } from 'lucide-react';
import { automationSettings, scoringRules } from '../data/mockData';

const iconMap = { Zap, MessageSquare, Phone, Mail, Database, Brain };

export default function AutomationSettings() {
    const [settings, setSettings] = useState(automationSettings);
    const [rules, setRules] = useState(scoringRules);
    const [saved, setSaved] = useState(false);

    const toggleSetting = (id) => {
        setSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
    };

    const updateRule = (id, value) => {
        setRules(prev => prev.map(r => r.id === id ? { ...r, value: parseInt(value) } : r));
    };

    const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

    return (
        <div className="page-container max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="page-title flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center"><Settings className="w-5 h-5 text-white" /></div>
                    Automation & Settings
                </h1>
                <p className="page-subtitle mt-2">Configure automations, integrations, and scoring rules.</p>
            </div>

            {/* Automation Toggles */}
            <div className="mb-8">
                <h2 className="section-title flex items-center gap-2"><Zap className="w-4 h-4 text-amber-400" /> Automation Rules</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {settings.map(s => {
                        const Icon = iconMap[s.icon] || Zap;
                        return (
                            <div key={s.id} className={`glass-card p-5 flex items-start gap-4 transition-all ${s.enabled ? 'border-primary-500/20' : 'opacity-70'}`}>
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.enabled ? 'bg-primary-500/15 text-primary-400' : 'bg-dark-800 text-dark-500'}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className="text-sm font-semibold text-white">{s.name}</h3>
                                        <button onClick={() => toggleSetting(s.id)} className={`relative w-11 h-6 rounded-full transition-colors ${s.enabled ? 'bg-primary-500' : 'bg-dark-700'}`}>
                                            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${s.enabled ? 'left-[22px]' : 'left-0.5'}`} />
                                        </button>
                                    </div>
                                    <p className="text-xs text-dark-400 leading-relaxed">{s.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Scoring Rules */}
            <div className="mb-8">
                <h2 className="section-title flex items-center gap-2"><Sliders className="w-4 h-4 text-purple-400" /> Custom Scoring Rules</h2>
                <div className="glass-card p-6">
                    <div className="space-y-5">
                        {rules.map(r => (
                            <div key={r.id}>
                                <div className="flex items-center justify-between mb-2">
                                    <div><p className="text-sm font-medium text-white">{r.name}</p><p className="text-xs text-dark-500">{r.description}</p></div>
                                    <span className="text-sm font-bold text-primary-400">{r.value}/{r.max}</span>
                                </div>
                                <input type="range" min="0" max={r.max} value={r.value} onChange={e => updateRule(r.id, e.target.value)}
                                    className="w-full h-2 rounded-full bg-dark-700 appearance-none cursor-pointer accent-primary-500 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-primary-500/30" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Integrations */}
            <div className="mb-8">
                <h2 className="section-title flex items-center gap-2"><Database className="w-4 h-4 text-emerald-400" /> Integrations</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                    {[{ name: 'Salesforce CRM', status: 'Connected', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' }, { name: 'Slack', status: 'Connected', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' }, { name: 'WhatsApp', status: 'Not Connected', color: 'text-dark-400 bg-dark-800 border-dark-700/50' }].map((int, i) => (
                        <div key={i} className="glass-card p-4 text-center">
                            <p className="text-sm font-semibold text-white mb-2">{int.name}</p>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${int.color}`}>{int.status}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Save */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-dark-700/50">
                <button className="btn-secondary text-sm flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Reset</button>
                <button onClick={handleSave} className="btn-primary text-sm flex items-center gap-2">
                    {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Settings</>}
                </button>
            </div>
        </div>
    );
}
