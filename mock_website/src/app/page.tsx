import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-cyan-500/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-cyan-500/10 to-transparent blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <header className="flex justify-between items-center mb-24">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">STRESS LAB</span>
            </div>
            <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Analytics</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Security</a>
            </nav>
            <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95">
              Get Started
            </button>
          </header>

          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
              Test Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Limits.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              A professional-grade simulation environment built to stress-test your infrastructure and identify critical bottlenecks before your users do.
            </p>

            <div className="flex gap-4">
              <a href="/api/stress" className="px-8 py-4 bg-cyan-600/20 border border-cyan-500/50 rounded-xl font-bold text-cyan-400 hover:bg-cyan-600/30 transition-all">
                Test API Endpoint
              </a>
              <button className="px-8 py-4 bg-gray-900 border border-gray-800 rounded-xl font-bold hover:bg-gray-800 transition-all">
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: 'Latency', value: '42ms', change: '-12%', icon: 'M12 8v4l3 3' },
            { label: 'Throughput', value: '1.2k', change: '+18%', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { label: 'Uptime', value: '99.99%', change: '+0.01%', icon: 'M9 12l2 2 4-4' }
          ].map((stat, i) => (
            <div key={i} className="bg-gray-900/50 border border-white/5 p-8 rounded-3xl backdrop-blur-xl hover:border-cyan-500/30 transition-colors group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                  </svg>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-500 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-4xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm text-gray-600">
          <p>© 2026 Stress Lab. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
