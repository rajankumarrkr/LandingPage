import React, { useState, useEffect } from 'react';
import { getLinks, updateLinks } from '../api';
import { Save, ExternalLink, Settings, LayoutDashboard, Key, MessageCircle, Send } from 'lucide-react';

const AdminDashboard = () => {
    const [links, setLinks] = useState({ whatsapp: '', telegram: '' });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isLoggedIn) {
            fetchCurrentLinks();
        }
    }, [isLoggedIn]);

    const fetchCurrentLinks = async () => {
        try {
            const data = await getLinks();
            setLinks(data);
        } catch (err) {
            console.error("Failed to fetch links", err);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple client-side auth for demonstration
        if (password === 'admin123') {
            setIsLoggedIn(true);
        } else {
            alert('Incorrect password!');
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            await updateLinks(links);
            setMessage('Links updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Error updating links. Make sure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
                <div className="w-full max-w-md p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
                    <div className="flex justify-center mb-8">
                        <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500">
                            <Key size={32} />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-center mb-8">Admin Portal</h2>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Admin Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                placeholder="Enter password..."
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all"
                        >
                            Login to Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-6">
                <div className="flex items-center space-x-3 text-blue-500 mb-12">
                    <Settings className="animate-spin-slow" />
                    <span className="text-xl font-bold text-white tracking-tight">AdminPanel</span>
                </div>

                <nav className="space-y-2">
                    <button className="w-full flex items-center space-x-3 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium transition-all">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </button>
                    <button
                        onClick={() => setIsLoggedIn(false)}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:bg-slate-800 rounded-xl font-medium transition-all"
                    >
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 md:p-12 overflow-y-auto">
                <div className="max-w-3xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-3xl font-bold mb-2">General Settings</h1>
                        <p className="text-slate-400 text-lg">Manage your social community links displayed on the landing page.</p>
                    </header>

                    <form onSubmit={handleUpdate} className="space-y-8">
                        <div className="grid gap-8">
                            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
                                        <MessageCircle size={24} />
                                    </div>
                                    <h2 className="text-xl font-bold">WhatsApp Link</h2>
                                </div>
                                <div className="space-y-4">
                                    <input
                                        type="url"
                                        value={links.whatsapp}
                                        onChange={(e) => setLinks({ ...links, whatsapp: e.target.value })}
                                        className="w-full px-4 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                                        placeholder="https://chat.whatsapp.com/..."
                                        required
                                    />
                                    <p className="text-sm text-slate-500">Ensure the link starts with https://</p>
                                </div>
                            </div>

                            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                                        <Send size={24} />
                                    </div>
                                    <h2 className="text-xl font-bold">Telegram Link</h2>
                                </div>
                                <div className="space-y-4">
                                    <input
                                        type="url"
                                        value={links.telegram}
                                        onChange={(e) => setLinks({ ...links, telegram: e.target.value })}
                                        className="w-full px-4 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                        placeholder="https://t.me/..."
                                        required
                                    />
                                    <p className="text-sm text-slate-500">Ensure the link starts with https://</p>
                                </div>
                            </div>
                        </div>

                        {message && (
                            <div className={`p-4 rounded-xl font-medium text-center ${message.includes('success') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                {message}
                            </div>
                        )}

                        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-800">
                            <a
                                href="/"
                                target="_blank"
                                className="flex items-center space-x-2 px-6 py-3 text-slate-400 hover:text-white transition-colors"
                            >
                                <span>Preview Page</span>
                                <ExternalLink size={18} />
                            </a>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center space-x-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all disabled:opacity-50"
                            >
                                <Save size={20} />
                                <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
