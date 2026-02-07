import { useLocation, useNavigate } from 'react-router-dom';
import { AnalysisResult } from '../types';
import { useTheme } from '../context/ThemeContext';

export default function IdeasPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();
  const result = location.state as AnalysisResult;

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">No results to display</p>
          <button
            onClick={() => navigate('/input')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Start New Analysis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 px-10 py-3 sticky top-0 z-50 bg-white dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="size-8 flex items-center justify-center text-blue-600">
            <span className="material-symbols-outlined text-3xl">analytics</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold">PainSignal</h2>
        </div>
        <div className="flex flex-1 justify-end gap-8 items-center">
          <div className="hidden md:flex items-center gap-9">
            <a className="text-slate-900 dark:text-slate-200 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Analysis</a>
            <a className="text-blue-600 text-sm font-bold" href="#">Ideas</a>
            <a className="text-slate-900 dark:text-slate-200 text-sm font-medium hover:text-blue-600 transition-colors" href="#">Settings</a>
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
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
            Log Out
          </button>
        </div>
      </header>

      <main className="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] w-full flex flex-col gap-6">
          {/* Header Section */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2 text-sm">
              <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors" href="#">Home</a>
              <span className="text-slate-400">/</span>
              <span className="text-slate-900 dark:text-white font-medium">Product Ideas</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">Generated Product Opportunities</h1>
                <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl">
                  {result.ideas.length} actionable product concepts derived from high-frequency pain signals.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm">
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  Export Report
                </button>
              </div>
            </div>
          </div>

          {/* Ideas Grid */}
          <div className="grid grid-cols-1 gap-6">
            {result.ideas.map((idea, index) => (
              <article key={index} className="group relative flex flex-col md:flex-row bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
                <div className="flex-1 p-6 flex flex-col gap-6">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 tracking-widest uppercase">Idea #{index + 1}</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                          <span className="material-symbols-outlined text-[14px]">trending_up</span>
                          High Potential
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{idea.ideaTitle}</h3>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 transition" title="Save Idea">
                        <span className="material-symbols-outlined">bookmark</span>
                      </button>
                    </div>
                  </div>

                  {/* Problem Statement */}
                  <div className="bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 dark:border-red-500 p-4 rounded-r-lg">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-red-500 dark:text-red-400 mt-0.5 shrink-0">report_problem</span>
                      <div>
                        <p className="text-xs font-bold text-red-600 dark:text-red-400 uppercase mb-1">The Pain Point</p>
                        <p className="text-slate-900 dark:text-slate-200 text-sm leading-relaxed">{idea.problemItSolves}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* MVP Scope */}
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-600 text-[18px]">check_circle</span>
                        Proposed MVP Scope
                      </h4>
                      <ul className="space-y-2">
                        {idea.mvpScope.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-slate-900 dark:text-slate-300">
                            <span className="material-symbols-outlined text-green-500 text-[18px] shrink-0">done</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Gap Analysis */}
                    <div className="flex flex-col gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined text-orange-500 text-[18px]">psychology_alt</span>
                          Why Existing Tools Fail
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-l-2 border-orange-200 dark:border-orange-900 pl-3">
                          {idea.whyExistingToolsFail}
                        </p>
                      </div>
                      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Target User:</span>
                        <p className="text-sm text-slate-900 dark:text-slate-200 mt-1 font-medium">{idea.targetUser}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Side Actions */}
                <div className="w-full md:w-64 bg-slate-50 dark:bg-slate-800/50 flex-shrink-0 border-l border-slate-200 dark:border-slate-800 flex flex-col p-4 gap-4 justify-between">
                  <div className="w-full aspect-video md:aspect-square rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-inner flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-[48px]">lightbulb</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button className="w-full py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition shadow-sm">
                      View Details
                    </button>
                    <button className="w-full py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-semibold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                      Save Idea
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
