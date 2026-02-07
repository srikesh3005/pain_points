import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function PaywallPage() {
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 md:px-10 py-3">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-600">
            <span className="material-symbols-outlined">network_check</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight">PainSignal</h2>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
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
      <main className="flex-1 relative flex items-center justify-center px-4 py-12">
        {/* Blurred Report Background */}
        <div className="absolute inset-0 opacity-50">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 md:p-12 blur-sm">
              <div className="space-y-6">
                <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-4/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Paywall Modal */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-8 py-8 text-center relative">
              <div className="absolute top-4 right-4 size-24 bg-white/10 rounded-full blur-2xl"></div>
              <div className="size-12 rounded-full bg-white/20 flex items-center justify-center text-white mx-auto mb-4 relative z-10">
                <span className="material-symbols-outlined text-[24px]">lock</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 relative z-10">Unlock Full Report</h2>
              <p className="text-blue-100 text-sm relative z-10">Get instant access to your complete analysis</p>
            </div>

            {/* Modal Content */}
            <div className="px-8 py-8">
              {/* Pricing Options */}
              <div className="space-y-3 mb-8">
                {/* One-time Purchase */}
                <label className="flex items-start gap-4 p-4 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <input
                    type="radio"
                    name="pricing"
                    value="single"
                    defaultChecked
                    className="mt-1 size-5 accent-blue-600 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">$3</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">One-time</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">This report only</p>
                  </div>
                </label>

                {/* Lifetime Plan - Recommended */}
                <label className="flex items-start gap-4 p-4 rounded-lg border-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20 cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors relative">
                  <div className="absolute -top-3 left-4 bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                    RECOMMENDED
                  </div>
                  <input
                    type="radio"
                    name="pricing"
                    value="lifetime"
                    className="mt-1 size-5 accent-blue-600 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">$9</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">Lifetime</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">All reports forever</p>
                  </div>
                </label>
              </div>

              {/* Features List */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wide">What you get:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                    <span className="text-slate-600 dark:text-slate-400">Full pain point analysis</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                    <span className="text-slate-600 dark:text-slate-400">Product opportunities (10+ ideas)</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                    <span className="text-slate-600 dark:text-slate-400">Export as PDF/CSV</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                    <span className="text-slate-600 dark:text-slate-400">Confidence scores & sources</span>
                  </li>
                </ul>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-sm shadow-blue-600/20 transition-all flex items-center justify-center gap-2 mb-3">
                <span className="material-symbols-outlined">credit_card</span>
                Unlock Report
              </button>

              {/* Trust Signals */}
              <div className="flex items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">lock</span>
                  <span>SSL Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>Trusted by 5K+</span>
                </div>
              </div>
            </div>

            {/* Cancel Option */}
            <div className="px-8 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 text-center">
              <button
                onClick={() => navigate(-1)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium transition-colors"
              >
                Back to Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
