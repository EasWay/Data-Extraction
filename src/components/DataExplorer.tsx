import { useState } from 'react';
import { motion } from 'motion/react';
import { socialPosts, vendorEcosystem } from '../data';
import { Database, FileJson, MessageSquare, Table } from 'lucide-react';
import clsx from 'clsx';

export function DataExplorer() {
  const [sentimentFilter, setSentimentFilter] = useState<string>('All');

  const filteredPosts = socialPosts.filter(post => 
    sentimentFilter === 'All' ? true : post.sentiment === sentimentFilter
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 p-8 max-w-7xl mx-auto"
    >
      <header>
        <h2 className="text-4xl font-display font-bold tracking-tight mb-2">Data Explorer</h2>
        <p className="text-white/60 max-w-3xl leading-relaxed">
          Raw findings, social sentiment data, and the certified vendor ecosystem.
        </p>
      </header>

      <div className="space-y-12">
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl font-display font-semibold flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-white/40" />
              Social Sentiment Data (Simulated)
            </h3>
            
            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
              {['All', 'Positive', 'Neutral', 'Negative'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setSentimentFilter(filter)}
                  className={clsx(
                    "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                    sentimentFilter === filter 
                      ? "bg-white/10 text-white" 
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/50 text-white/40 font-mono text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Theme</th>
                  <th className="px-6 py-4 font-medium">Sentiment</th>
                  <th className="px-6 py-4 font-medium">Quote Snippet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredPosts.map((post, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-white/60 whitespace-nowrap">{post.date}</td>
                    <td className="px-6 py-4 font-medium text-white/80">{post.theme}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        post.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400' :
                        post.sentiment === 'Positive' ? 'bg-green-500/20 text-green-400' :
                        'bg-white/10 text-white/60'
                      }`}>
                        {post.sentiment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white/70 leading-relaxed max-w-md truncate hover:whitespace-normal hover:break-words cursor-pointer" title={post.text}>
                      {post.text}
                    </td>
                  </tr>
                ))}
                {filteredPosts.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-white/50 font-mono text-sm">
                      No posts found matching the selected filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
            <Database className="w-6 h-6 text-white/40" />
            Certified Vendor Ecosystem
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vendorEcosystem.map((vendor, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-display font-bold mb-1">{vendor.name}</h4>
                    <a href={vendor.url} target="_blank" rel="noreferrer" className="text-xs font-mono text-blue-400 hover:underline truncate block max-w-[200px]">
                      {vendor.url}
                    </a>
                  </div>
                  <span className="px-2 py-1 rounded-md bg-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                    {vendor.status}
                  </span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">{vendor.notes}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
            <FileJson className="w-6 h-6 text-white/40" />
            Primary JSON Deliverable Snippet
          </h3>
          <div className="p-6 rounded-2xl bg-black border border-white/10 overflow-x-auto">
            <pre className="text-xs font-mono text-white/60 leading-relaxed">
{`{
  "overview": "Exhaustive gap analysis, technical specification review, and re-architecture blueprint...",
  "facts_verified": [
    {
      "fact": "The legal mandate shifted from Act 870 to Act 1151 (effective Jan 2026), increasing the VAT registration threshold for goods to GHS 750,000 and structurally shifting the effective tax rate from 21.9% cascading to a 20% flat deduction model.",
      "confidence": 1.0
    },
    {
      "fact": "The API utilizes custom header authentication (COMPANY_TIN, COMPANY_SECURITY_KEY) and expects structured JSON payloads denoting FLAG types such as INVOICE, REFUND, and PARTIAL_REFUND.",
      "confidence": 0.95
    }
  ],
  "gaps": [
    {
      "id": "GAP-02",
      "area": "Reconciliation",
      "observed": "Parallel batch updates of offline invoices result in severe state mismatches between client enterprise servers and GRA backend servers.",
      "expected": "Deterministic syncing mechanisms utilizing idempotency keys ensuring no duplicate or lost financial records.",
      "severity": "Critical"
    }
  ]
}`}
            </pre>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
