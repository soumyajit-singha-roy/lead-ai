import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import VoiceAssistant from './VoiceAssistant';

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-dark-950">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content Area */}
            <div className="lg:pl-64 transition-all duration-300">
                <Navbar onMenuClick={() => setSidebarOpen(true)} />
                <main className="min-h-[calc(100vh-4rem)]">
                    <Outlet />
                </main>
            </div>

            {/* AI Voice Assistant */}
            <VoiceAssistant />
        </div>
    );
}
