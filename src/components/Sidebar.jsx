import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    UserPlus,
    Brain,
    BarChart3,
    Users,
    Settings,
    HelpCircle,
    LogOut,
    ChevronLeft,
    Sparkles,
    X,
} from 'lucide-react';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/leads/capture', label: 'Capture Lead', icon: UserPlus },
    { path: '/leads/analysis', label: 'AI Analysis', icon: Brain },
    { path: '/leads', label: 'Lead Management', icon: Users },
    { path: '/settings', label: 'Automation', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-screen z-50 flex flex-col transition-all duration-300 ease-in-out
          ${collapsed ? 'w-[72px]' : 'w-64'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-dark-900/95 backdrop-blur-xl border-r border-dark-700/50`}
            >
                {/* Logo */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-dark-700/50">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-shadow">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        {!collapsed && (
                            <span className="text-lg font-bold text-white tracking-tight">
                                Lead<span className="text-primary-400">AI</span>
                            </span>
                        )}
                    </Link>
                    <button
                        onClick={() => {
                            if (window.innerWidth < 1024) onClose();
                            else setCollapsed(!collapsed);
                        }}
                        className="w-7 h-7 rounded-lg bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors"
                    >
                        {window.innerWidth < 1024 ? (
                            <X className="w-4 h-4" />
                        ) : (
                            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
                        )}
                    </button>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {!collapsed && (
                        <p className="px-3 mb-3 text-[10px] font-semibold uppercase tracking-wider text-dark-500">
                            Main Menu
                        </p>
                    )}
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => window.innerWidth < 1024 && onClose()}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                  ${isActive
                                        ? 'bg-primary-500/15 text-primary-400 border border-primary-500/20 shadow-sm shadow-primary-500/10'
                                        : 'text-dark-400 hover:text-white hover:bg-dark-800/80'
                                    }`}
                                title={collapsed ? item.label : ''}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-400' : 'group-hover:text-primary-400'} transition-colors`} />
                                {!collapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="px-3 py-4 border-t border-dark-700/50 space-y-1">
                    <button className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-dark-400 hover:text-white hover:bg-dark-800/80 transition-all duration-200 w-full`} title={collapsed ? 'Help' : ''}>
                        <HelpCircle className="w-5 h-5 flex-shrink-0" />
                        {!collapsed && <span>Help & Support</span>}
                    </button>
                    <button onClick={() => { sessionStorage.removeItem('leadai_greeted'); navigate('/login'); }} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 w-full`} title={collapsed ? 'Logout' : ''}>
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}
