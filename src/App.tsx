import { useState } from 'react';
import { InputSection } from './components/InputSection';
import { MapVisualization } from './components/MapVisualization';
import { StatisticsPanel } from './components/StatisticsPanel';
import { simulateAnalysis } from './utils/mockData';
import type { SentimentData } from './types';

function App() {
  const [sentimentData, setSentimentData] = useState<SentimentData | null>(null);
  const [statement, setStatement] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);

  const handleAnalyze = () => {
    if (statement.trim()) {
      setIsAnalyzing(true);
      
      // Simulate API delay for better UX
      setTimeout(() => {
        const data = simulateAnalysis(statement);
        setSentimentData(data);
        setIsAnalyzing(false);
      }, 800);
    }
  };

  const togglePanel = () => {
    setIsPanelCollapsed(!isPanelCollapsed);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      {/* Cyberpunk Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pointer-events-none -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none -z-10" />
      
      {/* Header with Input - Fixed at top */}
      <header className="flex-shrink-0">
        <InputSection
          statement={statement}
          onStatementChange={setStatement}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />
      </header>

      {/* Main Content Area - Grid Layout */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-0 overflow-hidden">
        {/* Left Column: Map Visualization */}
        <div className="flex flex-col overflow-hidden">
          <div className="flex-1 p-4 overflow-hidden">
            {sentimentData ? (
              <div className="h-full bg-slate-900/50 backdrop-blur-sm rounded-lg border border-cyan-500/20 
                            shadow-xl shadow-cyan-500/10 overflow-hidden">
                <MapVisualization sentimentData={sentimentData} />
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-4 max-w-md px-4">
                  <div className="w-24 h-24 mx-auto mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20 animate-pulse" />
                    <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Ready to Analyze
                  </h2>
                  <p className="text-slate-400 text-lg">
                    Enter a sociopolitical statement to visualize global sentiment patterns
                  </p>
                  
                  <div className="pt-4 space-y-2">
                    <p className="text-slate-500 text-sm">Try these examples:</p>
                    <div className="space-y-2">
                      {[
                        'Universal Basic Income is necessary',
                        'Climate change requires immediate action',
                        'Nuclear energy is the future',
                      ].map((example) => (
                        <button
                          key={example}
                          onClick={() => setStatement(example)}
                          className="block w-full px-4 py-2 text-sm text-cyan-400 bg-slate-800/50 
                                   border border-cyan-500/30 rounded-lg hover:bg-slate-800 
                                   hover:border-cyan-400/50 transition-all"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Statistics Panel */}
        <aside className="flex-shrink-0 overflow-hidden">
          <StatisticsPanel
            sentimentData={sentimentData}
            isCollapsed={isPanelCollapsed}
            onToggle={togglePanel}
          />
        </aside>
      </main>

      {/* Footer */}
      <footer className="flex-shrink-0 backdrop-blur-md bg-slate-900/80 border-t border-cyan-500/30 px-6 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-slate-500">
          <span>Powered by mock sentiment analysis</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            System Online
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
