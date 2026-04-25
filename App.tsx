/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState('Overview');

  return (
    <div className="flex h-screen bg-[#05060b] text-[#e2e8f0] overflow-hidden font-sans p-4 gap-4">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="flex-1 flex flex-col min-h-0 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 blur-[128px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 blur-[128px] rounded-full pointer-events-none" />
        
        <Header />
        <Dashboard view={currentView} />
      </div>
    </div>
  );
}

