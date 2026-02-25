import { motion } from 'motion/react';
import { ArrowRight, Database, Key, Server, Store } from 'lucide-react';

export function Architecture() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 p-8 max-w-7xl mx-auto"
    >
      <header>
        <h2 className="text-4xl font-display font-bold tracking-tight mb-2">Architecture & Flows</h2>
        <p className="text-white/60 max-w-3xl leading-relaxed">
          The GRA e-VAT framework operates on a strict centralized "Clearance Model".
          An invoice possesses no legal validity until it traverses the GRA infrastructure.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">Architectural Topology</h3>
          
          <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/1920/1080?blur=10')] opacity-10 mix-blend-overlay" />
            
            <div className="relative z-10 space-y-12">
              <Node 
                icon={Store} 
                title="1. Taxpayer Integration Node" 
                desc="(POS/ERP/E-Commerce) Origin of transaction. Structures JSON/XML schema."
              />
              <Arrow />
              <Node 
                icon={Server} 
                title="2. Virtual Sales Data Controller (VSDC)" 
                desc="Middleware interface bridging taxpayer and GRA backend. Handles protocols."
              />
              <Arrow />
              <div className="grid grid-cols-2 gap-4">
                <Node 
                  icon={Key} 
                  title="3. SKMM" 
                  desc="Security Key Management Module. Cryptographic gatekeeper."
                  small
                />
                <Node 
                  icon={Database} 
                  title="4. CIS" 
                  desc="Certified Invoicing System. Validation engine and state DB."
                  small
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">Offline Fallback Constraints</h3>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                <Server className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h4 className="text-lg font-medium mb-2">ISP Failure Scenario</h4>
                <p className="text-sm text-white/60 leading-relaxed">
                  If the local client loses communication with the GRA CIS due to an ISP failure, the system allows the issuance of a provisional receipt utilizing cached keys.
                </p>
              </div>
            </div>

            <div className="pl-16 space-y-4">
              <div className="p-4 rounded-xl bg-black/50 border border-white/5">
                <div className="text-xs font-mono text-white/40 mb-1">Constraint 01</div>
                <div className="font-medium">24-Hour Buffer Limit</div>
                <div className="text-sm text-white/60 mt-1">Taxpayer is legally obligated to buffer transactions and upload within exactly 24 hours of connectivity restoration.</div>
              </div>
              
              <div className="p-4 rounded-xl bg-black/50 border border-white/5">
                <div className="text-xs font-mono text-white/40 mb-1">Constraint 02</div>
                <div className="font-medium">GRA Backend Downtime</div>
                <div className="text-sm text-white/60 mt-1">Administrative protocols state GRA will automatically issue a signature key to preferred contact channel to prevent retail paralysis.</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="text-sm font-mono text-white/40 mb-4">API Schema Response Example</h4>
            <pre className="text-xs font-mono text-green-400 bg-black p-4 rounded-xl overflow-x-auto">
{`{
  "distributor_tin": "C0000000000",
  "num": "INV-2026-001",
  "ysdcid": "VSDC-998877",
  "ysdcrecnum": 1042,
  "ysdcintdata": "REF-A1B2C3D4",
  "ysdcregsig": "ey...sig...",
  "ysdcmrctim": "2026-02-23T10:40:00Z",
  "ysdctime": "2026-02-23T10:40:01Z",
  "qr_code": "https://gra.gov.gh/verify/...",
  "status": "SUCCESS"
}`}
            </pre>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Node({ icon: Icon, title, desc, small = false }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md ${small ? 'flex-col text-center' : ''}`}
    >
      <div className={`rounded-xl bg-white/10 flex items-center justify-center shrink-0 ${small ? 'w-12 h-12' : 'w-16 h-16'}`}>
        <Icon className={`${small ? 'w-6 h-6' : 'w-8 h-8'} text-white`} />
      </div>
      <div>
        <h4 className={`font-display font-bold ${small ? 'text-sm' : 'text-lg'}`}>{title}</h4>
        <p className={`text-white/60 mt-1 ${small ? 'text-[10px]' : 'text-sm'}`}>{desc}</p>
      </div>
    </motion.div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center -my-6 relative z-0">
      <div className="w-px h-16 bg-gradient-to-b from-white/20 to-white/5" />
      <ArrowRight className="absolute top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 rotate-90" />
    </div>
  );
}
