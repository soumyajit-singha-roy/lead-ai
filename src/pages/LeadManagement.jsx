import { useState } from 'react';
import { Users, Search, Filter, ArrowUpDown, Eye, MoreHorizontal, Download } from 'lucide-react';
import { mockLeads, agents } from '../data/mockData';

const categoryBadge = (cat) => cat === 'Hot' ? 'badge-hot' : cat === 'Warm' ? 'badge-warm' : 'badge-cold';

export default function LeadManagement() {
    const [search, setSearch] = useState('');
    const [filterCat, setFilterCat] = useState('All');
    const [filterSource, setFilterSource] = useState('All');
    const [filterAgent, setFilterAgent] = useState('All');
    const [sortField, setSortField] = useState('score');
    const [sortDir, setSortDir] = useState('desc');

    const sources = ['All', ...new Set(mockLeads.map(l => l.source))];
    const categories = ['All', 'Hot', 'Warm', 'Cold'];

    let filtered = mockLeads.filter(l => {
        if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.email.toLowerCase().includes(search.toLowerCase())) return false;
        if (filterCat !== 'All' && l.category !== filterCat) return false;
        if (filterSource !== 'All' && l.source !== filterSource) return false;
        if (filterAgent !== 'All' && l.assignedTo !== filterAgent) return false;
        return true;
    });

    filtered.sort((a, b) => {
        const mod = sortDir === 'asc' ? 1 : -1;
        if (sortField === 'score') return (a.score - b.score) * mod;
        if (sortField === 'name') return a.name.localeCompare(b.name) * mod;
        if (sortField === 'date') return a.date.localeCompare(b.date) * mod;
        return 0;
    });

    const toggleSort = (field) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('desc'); }
    };

    return (
        <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="page-title flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center"><Users className="w-5 h-5 text-white" /></div>
                        Lead Management
                    </h1>
                    <p className="page-subtitle mt-2">Filter, sort, and manage all your leads.</p>
                </div>
                <button className="btn-secondary text-sm flex items-center gap-2 self-start"><Download className="w-4 h-4" /> Export CSV</button>
            </div>

            {/* Filters */}
            <div className="glass-card p-4 mb-6">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-800/60 border border-dark-700/50 focus-within:border-primary-500/30 flex-1 min-w-[200px]">
                        <Search className="w-4 h-4 text-dark-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." className="bg-transparent text-sm text-dark-200 placeholder-dark-500 outline-none w-full" />
                    </div>
                    <select value={filterCat} onChange={e => setFilterCat(e.target.value)} className="input-field !w-auto text-sm !py-2">
                        {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
                    </select>
                    <select value={filterSource} onChange={e => setFilterSource(e.target.value)} className="input-field !w-auto text-sm !py-2">
                        {sources.map(s => <option key={s} value={s}>{s === 'All' ? 'All Sources' : s}</option>)}
                    </select>
                    <select value={filterAgent} onChange={e => setFilterAgent(e.target.value)} className="input-field !w-auto text-sm !py-2">
                        <option value="All">All Agents</option>
                        {agents.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead><tr className="bg-dark-800/50 border-b border-dark-700/50">
                            {[{ f: 'name', l: 'Name' }, { f: 'score', l: 'Score' }, { f: '', l: 'Category' }, { f: '', l: 'Assigned To' }, { f: '', l: 'Source', hide: 'hidden md:table-cell' }, { f: 'date', l: 'Date', hide: 'hidden lg:table-cell' }, { f: '', l: 'Status' }].map(h => (
                                <th key={h.l} className={`text-left py-3 px-4 text-xs font-semibold text-dark-400 uppercase tracking-wider ${h.hide || ''}`}>
                                    {h.f ? <button onClick={() => toggleSort(h.f)} className="flex items-center gap-1 hover:text-white transition-colors">{h.l}<ArrowUpDown className="w-3 h-3" /></button> : h.l}
                                </th>
                            ))}
                        </tr></thead>
                        <tbody>
                            {filtered.map(lead => (
                                <tr key={lead.id} className="border-b border-dark-800/30 hover:bg-dark-800/30 transition-colors cursor-pointer group">
                                    <td className="py-3 px-4"><p className="font-medium text-white">{lead.name}</p><p className="text-xs text-dark-500">{lead.email}</p></td>
                                    <td className="py-3 px-4"><div className="flex items-center gap-2"><div className="w-8 h-1.5 rounded-full bg-dark-700 overflow-hidden"><div className={`h-full rounded-full ${lead.score >= 75 ? 'bg-red-500' : lead.score >= 45 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${lead.score}%` }} /></div><span className="text-white font-semibold text-xs">{lead.score}</span></div></td>
                                    <td className="py-3 px-4"><span className={categoryBadge(lead.category)}>{lead.category}</span></td>
                                    <td className="py-3 px-4 text-dark-300 text-xs">{lead.assignedTo}</td>
                                    <td className="py-3 px-4 text-dark-400 text-xs hidden md:table-cell">{lead.source}</td>
                                    <td className="py-3 px-4 text-dark-400 text-xs hidden lg:table-cell">{lead.date}</td>
                                    <td className="py-3 px-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-dark-800 text-dark-300 border border-dark-700/50">{lead.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-4 py-3 border-t border-dark-700/50 text-xs text-dark-400">
                    <span>Showing {filtered.length} of {mockLeads.length} leads</span>
                    <span>Page 1 of 1</span>
                </div>
            </div>
        </div>
    );
}
