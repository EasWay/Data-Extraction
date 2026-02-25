import { motion } from 'motion/react';
import { gaps, sentimentData } from '../data';
import { AlertTriangle, CheckCircle2, Clock, ServerCrash, ShieldAlert } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export function Dashboard() {
  const criticalGaps = gaps.filter(g => g.severity === 'Critical');
  const highGaps = gaps.filter(g => g.severity === 'High');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 p-8 max-w-7xl mx-auto"
    >
      <header>
        <h2 className="text-4xl font-display font-bold tracking-tight mb-2">Executive Summary</h2>
        <p className="text-white/60 max-w-3xl leading-relaxed">
          Critical Operational and Architectural Gaps in the Ghana Revenue Authority E-VAT Implementation.
          A centralized, Continuous Transaction Control (CTC) clearance model.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard title="Total Gaps Identified" value={gaps.length} icon={ShieldAlert} />
        <MetricCard title="Critical Severity" value={criticalGaps.length} icon={AlertTriangle} color="text-red-500" />
        <MetricCard title="High Severity" value={highGaps.length} icon={ServerCrash} color="text-orange-500" />
        <MetricCard title="Target Rollout" value="2026" icon={Clock} subtitle="Act 1151 Deadline" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">Critical Architectural Gaps</h3>
          <div className="space-y-4">
            {criticalGaps.map((gap, i) => (
              <motion.div
                key={gap.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="px-2 py-1 rounded-md bg-red-500/20 text-red-400 text-xs font-mono font-medium mb-2 inline-block">
                      {gap.id} • {gap.severity}
                    </span>
                    <h4 className="text-lg font-medium">{gap.area}</h4>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-white/40 uppercase text-[10px] font-bold tracking-wider mb-1">Observed Behavior</p>
                    <p className="text-white/80 leading-relaxed">{gap.observed}</p>
                  </div>
                  <div>
                    <p className="text-white/40 uppercase text-[10px] font-bold tracking-wider mb-1">Expected Behavior</p>
                    <p className="text-white/80 leading-relaxed">{gap.expected}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold border-b border-white/10 pb-4">Public Sentiment</h3>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 h-[400px] flex flex-col">
            <p className="text-sm text-white/60 mb-4">Analysis of digital discourse surrounding the e-VAT rollout across platforms.</p>
            <div className="flex-1 min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {sentimentData.map(s => (
                <div key={s.name} className="text-center">
                  <div className="text-xl font-mono font-bold">{s.value}%</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">{s.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MetricCard({ title, value, icon: Icon, color = "text-white", subtitle }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-white/60">{title}</h3>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div>
        <div className="text-4xl font-display font-bold">{value}</div>
        {subtitle && <div className="text-xs text-white/40 mt-1">{subtitle}</div>}
      </div>
    </div>
  );
}
