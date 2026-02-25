import { motion } from 'motion/react';
import { userStories } from '../data';
import { CheckCircle2, ChevronRight, Cpu, Network, ShieldCheck, Smartphone, XCircle } from 'lucide-react';
import clsx from 'clsx';

export function Innovations() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 p-8 max-w-7xl mx-auto"
    >
      <header>
        <h2 className="text-4xl font-display font-bold tracking-tight mb-2">Innovations Roadmap</h2>
        <p className="text-white/60 max-w-3xl leading-relaxed">
          Strategic innovations and remediation roadmap to resolve architectural gaps and design an improved, business-facing architecture.
        </p>
      </header>

      <div className="space-y-12">
        <section>
          <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
            <Network className="w-6 h-6 text-white/40" />
            Area 1: API Stability and Reconciliation
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InnovationCard 
              type="Pragmatic / Low-Effort"
              title="Idempotent UUID Middleware"
              desc="Implement strict idempotent design using UUID v4 transaction headers. If a client retries a payload due to timeout, GRA backend intercepts UUID and returns cached signature."
              sketch="Deploy Redis cache layer at API gateway mapping incoming UUIDs to successful response bodies with 72h TTL."
              beneficiaries="SME Accountants, ERP Integrators"
            />
            <InnovationCard 
              type="Strategic / Innovative"
              title="Edge-VSDC Micro-Appliances"
              desc="Deploy localized Edge-VSDC micro-appliances within data centers of major retail environments. Virtual machines act as authorized GRA node, signing locally with zero latency."
              sketch="Dockerized VSDC image deployed to retail environments, managed via Kubernetes, pushing to Apache Kafka queue over encrypted tunnels."
              beneficiaries="Enterprise Retailers, GRA Auditors"
              highlight
            />
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
            <Cpu className="w-6 h-6 text-white/40" />
            Area 2: Offline Fallback Flexibility
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InnovationCard 
              type="Pragmatic / Low-Effort"
              title="Rolling Synchronization Windows"
              desc="Increase hardcoded 24-hour offline fallback window to a 72-hour rolling window with automated API threshold alerts."
              sketch="Update CIS validation logic to accept timestamps up to 72 hours old without triggering compliance flag if signature sequence is unbroken."
              beneficiaries="Rural SMEs, Retail Cashiers"
            />
            <InnovationCard 
              type="Strategic / Innovative"
              title="USSD / GSM Fallback Protocols"
              desc="Introduce SMS-based USSD fallback protocol for critical SKMM key retrieval. If IP fails, POS triggers USSD via GSM modem to fetch daily signature key."
              sketch="Telecom integration exposing USSD endpoint securely mapped to SKMM database."
              beneficiaries="Taxpayers in low-connectivity zones"
              highlight
            />
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-display font-semibold mb-6 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-white/40" />
            Area 3: Enforcement Data Integration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InnovationCard 
              type="Pragmatic / Low-Effort"
              title="Public System Status API"
              desc="Develop public 'GRA System Status' API and dashboard. If system is degraded, automatic 'Enforcement Moratorium' token is generated and broadcast."
              sketch="Lightweight web dashboard reading server health checks and publishing uptime percentages dynamically."
              beneficiaries="Retail Managers, GRA Taskforce"
            />
            <InnovationCard 
              type="Strategic / Innovative"
              title="Diagnostic Auditor Mobile App"
              desc="Equip GRA field officers with specialized mobile app that scans physical receipt and instantly queries POS system's local health logs via secure Bluetooth/local network."
              sketch="Develop diagnostic app for GRA tablets that interfaces directly with local ERP error logs and offline buffer queues."
              beneficiaries="GRA Auditors, Business Owners"
              highlight
            />
          </div>
        </section>

        <section className="pt-8 border-t border-white/10">
          <h3 className="text-2xl font-display font-semibold mb-6">User Stories & Persona Flows</h3>
          <div className="space-y-4">
            {userStories.map((story, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-mono font-medium">
                    {story.persona}
                  </div>
                </div>
                <p className="text-lg font-medium mb-4">{story.story}</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
                  <div>
                    <h5 className="text-white/40 uppercase text-[10px] font-bold tracking-wider mb-2">Acceptance Criteria</h5>
                    <p className="text-white/80 leading-relaxed font-mono text-xs">{story.criteria}</p>
                  </div>
                  <PathDetails type="happy" content={story.happy} />
                  <PathDetails type="failure" content={story.failure} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}

function PathDetails({ type, content }: { type: 'happy' | 'failure', content: string }) {
  const isHappy = type === 'happy';
  return (
    <div className={clsx(
      "p-4 rounded-xl border",
      isHappy ? "bg-green-500/5 border-green-500/10" : "bg-red-500/5 border-red-500/10"
    )}>
      <h5 className={clsx(
        "uppercase text-[10px] font-bold tracking-wider mb-2 flex items-center gap-2",
        isHappy ? "text-green-400" : "text-red-400"
      )}>
        {isHappy ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
        {isHappy ? "Happy Path" : "Failure Path"}
      </h5>
      <p className="text-white/80 leading-relaxed font-mono text-xs">{content}</p>
    </div>
  );
}

function InnovationCard({ type, title, desc, sketch, beneficiaries, highlight = false }: any) {
  return (
    <div className={clsx(
      "p-6 rounded-2xl border flex flex-col h-full",
      highlight ? "bg-white/10 border-white/20" : "bg-white/5 border-white/10"
    )}>
      <div className="text-xs font-mono font-medium text-white/40 mb-3">{type}</div>
      <h4 className="text-xl font-display font-bold mb-4">{title}</h4>
      <p className="text-sm text-white/70 leading-relaxed mb-6 flex-1">{desc}</p>
      
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1 font-bold">Implementation Sketch</div>
          <p className="text-xs text-white/60 font-mono leading-relaxed">{sketch}</p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1 font-bold">Beneficiaries</div>
          <p className="text-xs text-white/80 font-medium">{beneficiaries}</p>
        </div>
      </div>
    </div>
  );
}
