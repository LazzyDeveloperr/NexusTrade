import { Shield, Lock, FileCheck } from 'lucide-react';

export default function Security() {
  return (
    <section className="py-24 border-y border-white/5 bg-[#030712] relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-6 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono uppercase tracking-widest">
              <Shield size={14} />
              Bank-Level Security
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Your assets, securely protected.
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              We employ military-grade encryption, cold storage for 98% of digital assets, and rigorous compliance checks to ensure your peace of mind.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full glass-panel flex items-center justify-center">
                  <Lock size={18} className="text-slate-300" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">AES-256 Encryption</h4>
                  <p className="text-sm text-slate-400">All sensitive data is encrypted at rest and in transit.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full glass-panel flex items-center justify-center">
                  <FileCheck size={18} className="text-slate-300" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">SOC 2 Type II Certified</h4>
                  <p className="text-sm text-slate-400">Audited independently by top-tier security firms annually.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Trust Logos Placeholder */}
            {['Plaid', 'Stripe', 'BitGo', 'Fireblocks'].map((logo, i) => (
              <div key={i} className="glass-panel aspect-video rounded-2xl flex items-center justify-center border border-white/5 hover:border-white/20 transition-colors">
                <span className="text-xl font-bold text-slate-500 tracking-wider font-serif italic">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
