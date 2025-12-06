import { Search } from 'lucide-react';

interface InputSectionProps {
  statement: string;
  onStatementChange: (text: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export function InputSection({
  statement,
  onStatementChange,
  onAnalyze,
  isAnalyzing,
}: InputSectionProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && statement.trim() && !isAnalyzing) {
      onAnalyze();
    }
  };

  return (
    <div className="relative backdrop-blur-md bg-slate-900/80 border-b border-cyan-500/30 shadow-lg shadow-cyan-500/10">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Global Sentiment Visualizer
        </h1>
        <p className="text-slate-400 text-sm mb-4">
          Enter a sociopolitical statement to visualize global sentiment patterns
        </p>
        
        <div className="flex gap-3">
          <div className="flex-1 relative group">
            <input
              type="text"
              value={statement}
              onChange={(e) => onStatementChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., Universal Basic Income is necessary"
              disabled={isAnalyzing}
              className="w-full px-4 py-3 pl-12 bg-slate-800/50 border border-cyan-500/30 rounded-lg 
                       text-slate-100 placeholder-slate-500
                       focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200
                       group-hover:border-cyan-400/50"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
          </div>
          
          <button
            onClick={onAnalyze}
            disabled={!statement.trim() || isAnalyzing}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 
                     text-white font-semibold rounded-lg
                     hover:from-cyan-400 hover:to-blue-500
                     disabled:from-slate-700 disabled:to-slate-600 disabled:cursor-not-allowed
                     transition-all duration-200
                     shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/40
                     disabled:shadow-none
                     relative overflow-hidden"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </span>
            ) : (
              'Analyze'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
