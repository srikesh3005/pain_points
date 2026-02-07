import { useLocation, useNavigate } from 'react-router-dom';
import { AnalysisResult } from '../types';
import { useTheme } from '../context/ThemeContext';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();
  const result = location.state as AnalysisResult;

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">No analysis results found</h1>
          <button
            onClick={() => navigate('/input')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-colors"
          >
            Start New Analysis
          </button>
        </div>
      </div>
    );
  }

  const totalAnalyzed = result.painPoints?.reduce((sum, p) => sum + (p.frequency || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 md:px-10 py-3">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined">network_check</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">PainSignal</h2>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors" href="#">Dashboard</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors" href="#">Discover</a>
          </nav>
        </div>
        <button
          onClick={toggleTheme}
          className="h-9 w-9 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors flex items-center justify-center"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="material-symbols-outlined">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 md:px-10 lg:px-20 py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
              <span className="material-symbols-outlined text-[16px]">home</span>
              <span>/</span>
              <span>Analysis Results</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight mb-2">What People Are Struggling With</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Deep insights from {totalAnalyzed} analyzed posts</p>
          </div>

          {/* Stats Box */}
          <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 mb-8 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-black text-blue-600 mb-1">{totalAnalyzed}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Total Analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{result.painPoints?.length || 0}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Pain Points</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{result.painClusters?.length || 0}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Themes</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">High</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Confidence</div>
              </div>
            </div>
          </div>

          {/* AI Insight Box */}
          <div className="bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-transparent dark:to-transparent border border-blue-200 dark:border-blue-800/50 rounded-lg p-6 mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex gap-4 relative z-10">
              <div className="shrink-0">
                <span className="material-symbols-outlined text-blue-600 text-[24px]">lightbulb</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="font-bold text-slate-900 dark:text-white">Key Insight</h2>
                  <span className="bg-blue-200 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold px-2 py-0.5 rounded">High Confidence</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  The most prevalent pain point is <strong>difficulty in {result.painPoints?.[0]?.title || 'problem identification'}</strong>, mentioned in {result.painPoints?.[0]?.frequency || 0} posts. This is closely followed by workflow integration challenges and lack of specialized tools.
                </p>
              </div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column: Pain Points */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Pain Points</h2>
                <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option>Sort by frequency</option>
                  <option>Sort by severity</option>
                </select>
              </div>

              {result.painPoints?.map((point, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-blue-200 dark:hover:border-blue-800 transition-colors shadow-sm">
                  <div className="flex gap-4 p-6">
                    {/* Color indicator by frequency */}
                    <div className={`w-1 rounded-full shrink-0 ${
                      point.frequency > 50 ? 'bg-red-500' :
                      point.frequency > 20 ? 'bg-orange-500' :
                      'bg-yellow-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{point.title}</h3>
                        <div className="shrink-0 flex gap-2">
                          <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                            {point.frequency}x
                          </span>
                        </div>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">{point.description}</p>
                      {point.examples && point.examples.length > 0 && (
                        <div className="text-xs text-slate-500 dark:text-slate-500">
                          <span className="font-semibold">Example:</span> "{point.examples[0]}"
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Themes */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Themes</h2>

              {result.painClusters?.map((cluster, idx) => {
                const maxFreq = Math.max(...(result.painClusters?.map(c => c.frequency || 0) || [0]));
                const percentage = maxFreq > 0 ? (cluster.frequency || 0) / maxFreq * 100 : 0;

                return (
                  <div key={idx} className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="material-symbols-outlined text-blue-600 text-[20px] shrink-0">category</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm">{cluster.theme}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cluster.frequency} posts</p>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{cluster.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 md:px-10 lg:px-20 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Ready for product opportunities?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Discover untapped market gaps based on this data</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={() => navigate('/paywall')}
              className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">lock_open</span>
              View Premium Ideas
            </button>
            <button
              onClick={() => navigate('/input')}
              className="flex-1 sm:flex-initial bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              New Analysis
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
