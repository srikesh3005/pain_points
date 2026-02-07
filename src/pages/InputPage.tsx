import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TimeRange, AnalysisResult } from '../types';
import { analyzePainPoints } from '../api/analyze';
import { useTheme } from '../context/ThemeContext';

interface InputPageProps {
  onAnalyze: (result: AnalysisResult) => void;
}

export default function InputPage({ onAnalyze }: InputPageProps) {
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();
  const [subreddits, setSubreddits] = useState('');
  const [keywords, setKeywords] = useState('');
  const [timeRange, setTimeRange] = useState<TimeRange>('7d');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const subredditArray = subreddits
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (subredditArray.length === 0) {
      alert('Please enter at least one subreddit');
      return;
    }

    const keywordArray = keywords
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);

    setIsLoading(true);
    navigate('/loading');

    try {
      const result = await analyzePainPoints({
        subreddits: subredditArray,
        keywords: keywordArray,
        timeRange,
      });
      onAnalyze(result);
      navigate('/results');
    } catch (error) {
      console.error('Analysis error:', error);
      navigate('/error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-[640px]">
        {/* Theme Toggle */}
        <div className="flex justify-end mb-6">
          <button
            onClick={toggleTheme}
            className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className="material-symbols-outlined">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
        {/* Header Section */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-full mb-2">
            <span className="material-symbols-outlined text-blue-600 text-xl">travel_explore</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Reddit Pain Point Analyzer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg font-normal max-w-lg mx-auto leading-relaxed">
            Uncover hidden opportunities and user frustrations in seconds.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          {/* Subreddits Input */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-900 dark:text-white" htmlFor="subreddits">
              Target Subreddits
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-[20px]">groups</span>
              </div>
              <input
                id="subreddits"
                type="text"
                value={subreddits}
                onChange={(e) => setSubreddits(e.target.value)}
                placeholder="e.g., r/startups, r/entrepreneur"
                className="block w-full rounded-lg border-0 py-3 pl-10 pr-4 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 sm:text-base leading-6 transition-all"
                disabled={isLoading}
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Separate multiple subreddits with commas.</p>
          </div>

          {/* Keywords Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-bold text-slate-900 dark:text-white" htmlFor="keywords">
                Filter by Keywords
              </label>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">Optional</span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-[20px]">filter_alt</span>
              </div>
              <input
                id="keywords"
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. pricing, bugs, feature requests"
                className="block w-full rounded-lg border-0 py-3 pl-10 pr-4 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 sm:text-base leading-6 transition-all"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">
              Time Range
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              {(['7d', '30d'] as const).map((range) => (
                <label key={range} className="cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="time-range"
                    type="radio"
                    value={range}
                    checked={timeRange === range}
                    onChange={(e) => setTimeRange(e.target.value as TimeRange)}
                    disabled={isLoading}
                  />
                  <div className="flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 rounded-md transition-all peer-checked:bg-white dark:peer-checked:bg-slate-900 peer-checked:text-blue-600 peer-checked:shadow-sm">
                    {range === '7d' ? 'Last 7 Days' : 'Last 30 Days'}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={isLoading}
              className="group w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-3.5 text-base font-bold text-white hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">analytics</span>
              Analyze Pain Points
            </button>

            {/* Privacy Note */}
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              <span>We respect Reddit's API terms. Analysis is anonymous and secure.</span>
            </div>
          </div>
        </div>

        {/* Bottom Helper */}
        <div className="text-center mt-6">
          <a className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center justify-center gap-1 group">
            Need help finding subreddits?
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>
  );
}
