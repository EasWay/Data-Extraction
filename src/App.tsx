/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Architecture } from './components/Architecture';
import { Compliance } from './components/Compliance';
import { Innovations } from './components/Innovations';
import { DataExplorer } from './components/DataExplorer';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex min-h-screen bg-black text-white font-sans selection:bg-white/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 overflow-y-auto h-screen bg-gradient-to-br from-black via-zinc-950 to-black">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && <Dashboard key="overview" />}
          {activeTab === 'architecture' && <Architecture key="architecture" />}
          {activeTab === 'compliance' && <Compliance key="compliance" />}
          {activeTab === 'innovations' && <Innovations key="innovations" />}
          {activeTab === 'data' && <DataExplorer key="data" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

