import { motion } from 'motion/react';
import { taxComparisonData } from '../data';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AlertCircle, CheckCircle2, FileText, Landmark } from 'lucide-react';

export function Compliance() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 p-8 max-w-7xl mx-auto"
    >
      <header>
        <h2 className="text-4xl font-display font-bold tracking-tight mb-2">Compliance & Impact</h2>
        <p className="text-white/60 max-w-3xl leading-relaxed">
          Legislative evolution from Act 870 to Act 1151, recalculation of tax logic, and the enforcement paradox.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">Tax Logic Recalculation</h3>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-sm text-white/60 mb-6">
              Prior to 2026, NHIL and GETFund created a cascading effect (21.9%). Under Act 1151, they are computed concurrently on the same base transaction value, rendering a flat 20% effective tax rate.
            </p>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={taxComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{ fill: '#222' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="Legacy" fill="#444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Act1151" fill="#fff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Landmark className="w-6 h-6 text-white/40 mb-4" />
              <h4 className="font-display font-bold text-lg mb-1">GH¢750,000</h4>
              <p className="text-xs text-white/60">New VAT Registration Threshold</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <FileText className="w-6 h-6 text-white/40 mb-4" />
              <h4 className="font-display font-bold text-lg mb-1">Zero-Revenue</h4>
              <p className="text-xs text-white/60">Threshold for Non-Resident Digital Services</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">The Enforcement Paradox</h3>
          
          <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-lg font-medium text-red-100 mb-2">The "Melcom Case"</h4>
                <p className="text-sm text-red-200/70 leading-relaxed">
                  Early 2023: GRA task force conducted high-profile raids on major retail outlets. Enforcement officers arrested retail managers for allegedly evading tax by issuing physical receipts that lacked the required e-VAT cryptographic signatures.
                </p>
              </div>
            </div>

            <div className="border-t border-red-500/20 pt-6">
              <h5 className="text-sm font-bold text-red-100 uppercase tracking-wider mb-4">The Root Cause</h5>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <p className="text-sm text-red-200/80">Extreme API latency and frequent unannounced downtime.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <p className="text-sm text-red-200/80">Local servers programmatically forced into legally mandated offline fallback.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <p className="text-sm text-red-200/80">Data reconciliation failed when internet resumed (state mismatch).</p>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4 pt-4">Onboarding Pathways</h3>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                <span className="font-mono text-xs font-bold">1</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">API Integration (Enterprise Level)</h4>
                <p className="text-xs text-white/60 leading-relaxed">For entities possessing existing ERPs or bespoke POS. Requires joint UAT and mandatory 4-week sandbox testing. Official estimate: 1 month (enterprise reports indicate longer).</p>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                <span className="font-mono text-xs font-bold">2</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">Free GRA Software (SME Level)</h4>
                <p className="text-xs text-white/60 leading-relaxed">For small to medium enterprises lacking complex backend systems. Windows desktop, Android mobile, and web portal. Typically requires 2-week onboarding.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
