import React, { useState, useEffect } from 'react';
import { getLinks } from '../api';
import {
    MessageCircle,
    Send,
    TrendingUp,
    DollarSign,
    Users,
    ArrowRight,
    Star,
    CheckCircle2,
    Zap
} from 'lucide-react';

const LandingPage = () => {
    const [links, setLinks] = useState({ whatsapp: '', telegram: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLinks = async () => {
            try {
                const data = await getLinks();
                setLinks(data);
            } catch (err) {
                console.error("Failed to fetch links", err);
            } finally {
                setLoading(false);
            }
        };
        fetchLinks();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-[#020617]">
            <div className="relative w-20 h-20">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-500/20 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-t-emerald-500 rounded-full animate-spin"></div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200 font-sans">
            {/* Ambient Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[120px] rounded-full animate-pulse"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/50 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                            <TrendingUp className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            EarnWala
                        </span>
                    </div>
                    <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
                        <a href="#features" className="hover:text-emerald-400 transition-colors">How it works</a>
                        <a href="#stats" className="hover:text-emerald-400 transition-colors">Success Stories</a>
                        <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all">
                            About Us
                        </button>
                    </div>
                </div>
            </nav>

            <main className="relative pt-32 lg:pt-48 pb-20">
                {/* Hero Section */}
                <section className="container mx-auto px-6 text-center">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm font-semibold mb-8 animate-fade-in">
                        <Star size={14} className="fill-current" />
                        <span>The #1 Earning Community in 2026</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
                        Turn Your Time Into <br />
                        <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent italic px-2">
                            Daily Profits
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed font-medium">
                        Stop missing out on market secrets. Join 10k+ members making daily passive income through our exclusive, verified earning paths.
                    </p>

                    {/* CTA Container */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
                        <a
                            href={links.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center space-x-3 px-10 py-5 bg-[#25D366] hover:bg-[#22c35e] text-white rounded-2xl font-black text-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_40px_-10px_rgba(37,211,102,0.4)] w-full sm:w-auto overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                            <MessageCircle size={28} />
                            <span>Join WhatsApp</span>
                        </a>

                        <a
                            href={links.telegram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center space-x-3 px-10 py-5 bg-[#0088cc] hover:bg-[#007ab8] text-white rounded-2xl font-black text-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_40px_-10px_rgba(0,136,204,0.4)] w-full sm:w-auto overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                            <Send size={28} />
                            <span>Join Telegram</span>
                        </a>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-wrap justify-center items-center gap-8 text-slate-500 font-bold uppercase tracking-widest text-xs">
                        <div className="flex items-center space-x-2">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            <span>Verified Earnings</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            <span>Daily Payouts</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            <span>Active 24/7</span>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="container mx-auto px-6 mt-32 md:mt-48">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Master the Art of Earning</h2>
                        <p className="text-slate-400 max-w-xl mx-auto">Our community provides the tools and signals you need to succeed in the modern digital economy.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="group p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 hover:border-emerald-500/30 transition-all duration-500 hover:bg-slate-900/80">
                            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-8 group-hover:scale-110 transition-transform">
                                <DollarSign size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Premium Signals</h3>
                            <p className="text-slate-400 leading-relaxed">Exclusive high-accuracy signals for daily earning opportunities shared by our veteran team.</p>
                        </div>

                        {/* Card 2 */}
                        <div className="group p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 hover:border-blue-500/30 transition-all duration-500 hover:bg-slate-900/80 md:-mt-6">
                            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform">
                                <Users size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Elite Network</h3>
                            <p className="text-slate-400 leading-relaxed">Connect with 10k+ like-minded individuals who are already on their path to financial freedom.</p>
                        </div>

                        {/* Card 3 */}
                        <div className="group p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 hover:border-purple-500/30 transition-all duration-500 hover:bg-slate-900/80">
                            <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 mb-8 group-hover:scale-110 transition-transform">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Instant Access</h3>
                            <p className="text-slate-400 leading-relaxed">No waiting. Once you join, you get immediate access to all current and past earning guides.</p>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="container mx-auto px-6 mt-32 md:mt-48 text-center bg-gradient-to-b from-emerald-500/5 to-transparent py-24 rounded-[4rem] border border-white/5">
                    <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to change your life?</h2>
                    <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">Don't be the one watching from the sidelines. Start today and see the results by tomorrow.</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={links.whatsapp}
                            className="bg-emerald-500 px-8 py-4 rounded-2xl font-bold text-white shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all"
                        >
                            Get Started Now
                        </a>
                        <button className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors">
                            <span>See how it works</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-12 bg-[#020617]">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center space-x-2">
                        <TrendingUp className="text-emerald-500" size={24} />
                        <span className="text-xl font-bold">EarnEdge</span>
                    </div>
                    <div className="text-slate-500 text-sm">
                        &copy; 2024 EarnEdge Community. All rights reserved.
                    </div>
                    <div className="flex space-x-6 text-slate-500">
                        <a href="/admin" className="hover:text-emerald-400 transition-colors">Admin Panel</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
