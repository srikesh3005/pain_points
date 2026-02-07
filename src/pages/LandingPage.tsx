import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <span className="material-symbols-outlined text-[20px]">radar</span>
              </div>
              <span className="text-xl font-bold tracking-tight">PainSignal</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors" href="#how-it-works">How it works</a>
              <a className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors" href="#">Pricing</a>
              <a className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors" href="#">Login</a>
            </nav>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="hidden md:flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <span className="material-symbols-outlined">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
              </button>
              <button
                onClick={() => user ? signOut() : navigate('/auth')}
                className="hidden md:flex h-9 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700 active:scale-95 transition-all"
              >
                {user ? 'Sign Out' : 'Get Started'}
              </button>
              <button className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg text-slate-900 dark:text-white">
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
          <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[100px] opacity-50 dark:opacity-20 pointer-events-none"></div>
          <div className="mx-auto max-w-[1200px] px-4 md:px-8">
            <div className="flex flex-col items-center text-center gap-8 md:gap-10">
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                Now analysing 50k+ daily comments
              </div>
              <div className="max-w-[800px] space-y-4">
                <h1 className="text-4xl font-black leading-[1.1] tracking-tighter text-slate-900 dark:text-white md:text-6xl lg:text-7xl">
                  Find real problems people are <span className="text-blue-600">already complaining</span> about
                </h1>
                <p className="mx-auto max-w-[600px] text-lg text-slate-600 dark:text-slate-400 md:text-xl leading-relaxed">
                  Stop guessing. PainSignal scans Reddit communities to extract validated product ideas from genuine user frustrations.
                </p>
              </div>
              <div className="flex flex-col w-full sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => navigate('/input')}
                  className="h-12 w-full sm:w-auto min-w-[160px] rounded-lg bg-blue-600 px-8 text-base font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Analyze Reddit
                </button>
                <button className="h-12 w-full sm:w-auto min-w-[160px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-8 text-base font-bold text-slate-700 dark:text-slate-200 transition-all hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-700">
                  View Demo
                </button>
              </div>
              <div className="pt-8 w-full max-w-[1000px]">
                <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[2/1]">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 via-transparent to-transparent z-10"></div>
                  <div 
                    className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600"
                    style={{
                      backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200')",
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800/50" id="how-it-works">
          <div className="mx-auto max-w-[1200px] px-4 md:px-8">
            <div className="flex flex-col gap-12 md:gap-16">
              <div className="text-center space-y-4 max-w-[720px] mx-auto">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  From complaint to concept in 3 steps
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  Our AI analyzes thousands of comments to find the hidden gems within the noise.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: 'search', title: '1. Input', desc: 'Choose your niche subreddit to target specific communities. We support over 50,000 active communities.' },
                  { icon: 'psychology', title: '2. Extract', desc: 'AI identifies recurring pain points and frustrations, filtering out noise and low-effort complaints.' },
                  { icon: 'lightbulb', title: '3. Ideate', desc: 'Get actionable product solutions based on real data. We generate validated feature lists for you.' },
                ].map((step, i) => (
                  <div key={i} className="group relative flex flex-col items-start gap-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-8 hover:border-blue-600/20 hover:shadow-lg transition-all">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[28px]">{step.icon}</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="mx-auto max-w-[1000px] px-4 md:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-16 text-center text-white shadow-2xl md:px-12 md:py-20">
              <div className="absolute top-0 left-0 -z-10 h-full w-full opacity-10">
                <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-center gap-6">
                <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                  Ready to find your next idea?
                </h2>
                <p className="max-w-[600px] text-lg text-blue-100 md:text-xl">
                  Join other indie hackers finding profitable niches today. Start analyzing your first subreddit for free.
                </p>
                <div className="mt-4 flex flex-col w-full sm:w-auto sm:flex-row gap-4">
                  <button
                    onClick={() => navigate(user ? '/input' : '/auth')}
                    className="h-12 rounded-lg bg-white px-8 text-base font-bold text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    Start Analyzing for Free
                  </button>
                </div>
                <p className="text-sm text-blue-200">No credit card required</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white">
                <span className="material-symbols-outlined text-[16px]">radar</span>
              </div>
              <span className="text-lg font-bold">PainSignal</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
              <a className="hover:text-blue-600 transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-blue-600 transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-blue-600 transition-colors" href="#">Contact</a>
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-500">
              © 2024 PainSignal. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
