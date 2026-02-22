import { Bell, Search, Menu, Sparkles } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
    return (
        <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 md:px-6 bg-dark-900/80 backdrop-blur-xl border-b border-dark-700/50">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden w-9 h-9 rounded-xl bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors"
                >
                    <Menu className="w-5 h-5" />
                </button>

                {/* Search */}
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-800/60 border border-dark-700/50 focus-within:border-primary-500/30 transition-colors w-72">
                    <Search className="w-4 h-4 text-dark-500" />
                    <input
                        type="text"
                        placeholder="Search leads, reports..."
                        className="bg-transparent text-sm text-dark-200 placeholder-dark-500 outline-none w-full"
                    />
                    <kbd className="hidden lg:inline-flex px-1.5 py-0.5 text-[10px] font-medium text-dark-500 bg-dark-700/80 rounded border border-dark-600">
                        ⌘K
                    </kbd>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
                {/* AI Status */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-medium text-emerald-400">AI Active</span>
                </div>

                {/* Notifications */}
                <button className="relative w-9 h-9 rounded-xl bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-dark-900" />
                </button>

                {/* User Avatar */}
                <div className="flex items-center gap-3 pl-3 border-l border-dark-700/50">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-medium text-white leading-tight">Admin</p>
                        <p className="text-[11px] text-dark-400">Pro Plan</p>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-primary-500/20">
                        A
                    </div>
                </div>
            </div>
        </header>
    );
}
