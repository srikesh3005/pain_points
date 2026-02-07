import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function ErrorPage() {
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();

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
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors" href="#">Saved</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-600 text-sm font-medium transition-colors" href="#">Settings</a>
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
      <main className="flex-1 px-6 md:px-20 lg:px-40 py-12">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          {/* Page Title */}
          <div className="flex flex-col gap-3 pb-8 border-b border-slate-200 dark:border-slate-800">
            <h1 className="text-4xl font-black tracking-tight">System States</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Something went wrong during your analysis.</p>
          </div>

          {/* Error State Component */}
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider">Error</span>
                <h2 className="text-2xl font-bold">Unable to Complete Analysis</h2>
              </div>
              <p className="text-slate-500 dark:text-slate-400 max-w-2xl">There was a problem processing your request. Please try again.</p>
            </div>

            {/* Error Component */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 flex flex-col md:flex-row items-center md:items-start gap-8 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="shrink-0">
                <div className="size-16 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500 dark:text-red-400 ring-4 ring-white dark:ring-slate-900">
                  <span className="material-symbols-outlined text-[32px]">cloud_off</span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left z-0">
                <h3 className="text-slate-900 dark:text-white text-xl font-bold mb-2">Unable to fetch data right now</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-lg mb-6 leading-relaxed">
                  We hit a snag connecting to the server. This might be due to a temporary rate limit or connection issue. Please wait a moment and try again.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <button
                    onClick={() => navigate('/input')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                    Try Again
                  </button>
                  <button className="bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium px-6 py-2.5 rounded-lg transition-colors border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Alternative: Empty State */}
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider">Alternative</span>
                <h2 className="text-2xl font-bold">No Results Found</h2>
              </div>
              <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Your search criteria didn't return any data.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 flex flex-col items-center justify-center text-center shadow-sm">
              <div className="size-32 mb-6 rounded-full bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border border-dashed border-slate-200 dark:border-slate-700 m-2"></div>
                <span className="material-symbols-outlined text-[48px] text-slate-300 dark:text-slate-600">manage_search</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold mb-3">No data found</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8 leading-relaxed">
                Not enough discussions found for this input. Try broadening your keywords or selecting different subreddits.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/input')}
                  className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  Go Back
                </button>
                <button
                  onClick={() => navigate('/input')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm shadow-blue-600/20 transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                  Modify Search
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-10 px-10 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 dark:text-slate-600 text-sm">© 2024 PainSignal Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="text-slate-400 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors text-sm" href="#">Status</a>
            <a className="text-slate-400 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors text-sm" href="#">Privacy</a>
            <a className="text-slate-400 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors text-sm" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
