export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-display flex flex-col items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-[640px] flex flex-col gap-8 bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-xl p-8 md:p-12 transition-all">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-4">
          {/* Logo / Icon */}
          <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-600 mb-2">
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>analytics</span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight">Analyzing Market Signals</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Please keep this window open while we process the data.</p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <p className="text-sm font-medium">Processing threads...</p>
            <p className="text-sm font-bold text-blue-600">72%</p>
          </div>
          {/* Progress Bar */}
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: '72%' }}
            ></div>
          </div>
          <div className="flex justify-between items-start text-xs text-slate-400 dark:text-slate-500 mt-1">
            <span>Current task: Clustering 150 data points</span>
            <span>~15s remaining</span>
          </div>
        </div>

        {/* Steps Timeline */}
        <div className="mt-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 border border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-[32px_1fr] gap-x-4">
            {/* Step 1: Completed */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>check</span>
              </div>
              <div className="w-0.5 bg-slate-200 dark:bg-slate-700 h-full min-h-[24px]"></div>
            </div>
            <div className="pb-6 pt-1">
              <h3 className="text-sm font-medium">Fetching Reddit threads</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Completed successfully</p>
            </div>

            {/* Step 2: Completed */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>check</span>
              </div>
              <div className="w-0.5 bg-slate-200 dark:bg-slate-700 h-full min-h-[24px]"></div>
            </div>
            <div className="pb-6 pt-1">
              <h3 className="text-sm font-medium">Analyzing sentiment</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Processed 1,240 comments</p>
            </div>

            {/* Step 3: Active */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600/10 text-blue-600 animate-pulse ring-4 ring-blue-600/5">
                <span className="material-symbols-outlined animate-spin" style={{ fontSize: '20px' }}>progress_activity</span>
              </div>
              <div className="w-0.5 bg-slate-200 dark:bg-slate-700 h-full min-h-[24px]"></div>
            </div>
            <div className="pb-6 pt-1">
              <h3 className="text-sm font-semibold text-blue-600">Clustering pain points</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Identifying common themes...</p>
            </div>

            {/* Step 4: Pending */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>radio_button_unchecked</span>
              </div>
            </div>
            <div className="pt-1">
              <h3 className="text-sm font-medium text-slate-400 dark:text-slate-600">Generating report</h3>
              <p className="text-xs text-slate-400 dark:text-slate-600 mt-0.5">Final formatting</p>
            </div>
          </div>
        </div>

        {/* Footer / Educational Tip */}
        <div className="flex flex-col items-center gap-6 mt-2">
          <div className="bg-blue-50 dark:bg-blue-900/10 text-blue-800 dark:text-blue-200 px-4 py-3 rounded-lg text-xs md:text-sm text-center max-w-md border border-blue-100 dark:border-blue-900/20">
            <span className="font-semibold block sm:inline mb-1 sm:mb-0">Did you know?</span>
            PainSignal analyzes over 10k data points per session to ensure accuracy.
          </div>
          <button className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-sm font-medium transition-colors px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            Cancel Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
