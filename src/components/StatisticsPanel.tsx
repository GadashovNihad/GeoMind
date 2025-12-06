import { TrendingUp, TrendingDown, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import type { SentimentData, CountryScore } from '../types';

interface StatisticsPanelProps {
  sentimentData: SentimentData | null;
  isCollapsed: boolean;
  onToggle: () => void;
}

function calculateTopSupporters(sentimentData: SentimentData): CountryScore[] {
  const scores = Object.values(sentimentData.countries)
    .map(country => ({
      countryName: country.countryName,
      score: country.score,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  
  return scores;
}

function calculateTopOpponents(sentimentData: SentimentData): CountryScore[] {
  const scores = Object.values(sentimentData.countries)
    .map(country => ({
      countryName: country.countryName,
      score: country.score,
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
  
  return scores;
}

function calculateGlobalConsensus(sentimentData: SentimentData): number {
  const scores = Object.values(sentimentData.countries).map(c => c.score);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return Math.round(average);
}

export function StatisticsPanel({ sentimentData, isCollapsed, onToggle }: StatisticsPanelProps) {
  if (!sentimentData) {
    return null;
  }

  const topSupporters = calculateTopSupporters(sentimentData);
  const topOpponents = calculateTopOpponents(sentimentData);
  const globalConsensus = calculateGlobalConsensus(sentimentData);
  
  // Convert -100 to +100 range to 0-100 percentage for progress bar
  const consensusPercentage = ((globalConsensus + 100) / 200) * 100;

  return (
    <div className={`h-full backdrop-blur-md bg-slate-900/90 border-l border-cyan-500/30 
                    flex flex-col transition-all duration-300
                    ${isCollapsed ? 'w-12' : 'w-full'}`}>
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="p-3 border-b border-cyan-500/30 hover:bg-cyan-500/10 transition-colors
                   flex items-center justify-center text-cyan-400"
      >
        {isCollapsed ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>

      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Global Consensus */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-400">
              <Globe className="w-5 h-5" />
              <h3 className="font-semibold text-lg">Global Consensus</h3>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Average Score</span>
                <span className={`font-bold ${
                  globalConsensus > 0 ? 'text-green-400' : 
                  globalConsensus < 0 ? 'text-red-400' : 
                  'text-slate-400'
                }`}>
                  {globalConsensus > 0 ? '+' : ''}{globalConsensus}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                <div
                  className={`absolute top-0 left-0 h-full transition-all duration-500 ${
                    globalConsensus > 0 ? 'bg-gradient-to-r from-green-500 to-green-400' :
                    globalConsensus < 0 ? 'bg-gradient-to-r from-red-500 to-red-400' :
                    'bg-gradient-to-r from-slate-500 to-slate-400'
                  }`}
                  style={{ width: `${consensusPercentage}%` }}
                />
                {/* Center marker */}
                <div className="absolute top-0 left-1/2 w-0.5 h-full bg-slate-600" />
              </div>
              
              <div className="flex justify-between text-xs text-slate-500">
                <span>Disagree</span>
                <span>Neutral</span>
                <span>Agree</span>
              </div>
            </div>
          </div>

          {/* Top Supporters */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-green-400">
              <TrendingUp className="w-5 h-5" />
              <h3 className="font-semibold text-lg">Top Supporters</h3>
            </div>
            
            <div className="space-y-2">
              {topSupporters.map((country, index) => (
                <div
                  key={country.countryName}
                  className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg
                           border border-green-500/20 hover:border-green-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-green-400 font-bold text-lg">#{index + 1}</span>
                    <span className="text-slate-200 font-medium">{country.countryName}</span>
                  </div>
                  <span className="text-green-400 font-bold">+{country.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Opponents */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-red-400">
              <TrendingDown className="w-5 h-5" />
              <h3 className="font-semibold text-lg">Top Opponents</h3>
            </div>
            
            <div className="space-y-2">
              {topOpponents.map((country, index) => (
                <div
                  key={country.countryName}
                  className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg
                           border border-red-500/20 hover:border-red-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-red-400 font-bold text-lg">#{index + 1}</span>
                    <span className="text-slate-200 font-medium">{country.countryName}</span>
                  </div>
                  <span className="text-red-400 font-bold">{country.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
