import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signInWithGoogle, signInWithEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [password, setPassword] = useState('');

  const handleSuccess = () => {
    const redirectTo = (location.state as { from?: string } | null)?.from ?? '/input';
    navigate(redirectTo);
  };

  const handleEmailSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await signInWithEmail(email, password);
      handleSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setIsLoading(true);
    try {
      await signInWithGoogle();
      handleSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark min-h-screen flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="w-full max-w-md mx-auto">
        {/* Logo Header */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-blue-600/10 rounded-lg flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined text-[24px]">wifi_tethering</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-text-main-light dark:text-text-main-dark">PainSignal</span>
          </div>
          <h1 className="text-2xl font-bold text-center text-text-main-light dark:text-text-main-dark tracking-tight">Welcome back</h1>
          <p className="text-text-sub-light dark:text-text-sub-dark text-center mt-2 text-sm">Analyze Reddit data faster. Sign in to your account.</p>
        </div>

        {/* Auth Card */}
        <div className="bg-card-light dark:bg-card-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 sm:p-8">
          {error ? (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
              {error}
            </div>
          ) : null}

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleGoogle}
              disabled={isLoading}
              className="group relative flex w-full justify-center items-center gap-3 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#253240] px-4 py-2.5 text-sm font-semibold text-text-main-light dark:text-text-main-dark transition-all hover:bg-gray-50 dark:hover:bg-[#2a3848] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 dark:focus:ring-offset-background-dark disabled:opacity-50"
            >
              {/* Google SVG */}
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-light dark:border-border-dark"></div>
            </div>
            <div className="relative flex justify-center text-sm font-medium leading-6">
              <span className="bg-card-light dark:bg-card-dark px-3 text-text-sub-light dark:text-text-sub-dark">or</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {step === 'email' ? (
              <>
                <div>
                  <label className="block text-sm font-medium leading-6 text-text-main-light dark:text-text-main-dark" htmlFor="email">
                    Email address
                  </label>
                  <div className="mt-2 relative">
                    <input
                      className="block w-full rounded-lg border-0 py-2.5 px-3 text-text-main-light dark:text-white shadow-sm ring-1 ring-inset ring-border-light dark:ring-border-dark bg-white dark:bg-[#1f2933] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      id="email"
                      name="email"
                      placeholder="name@work-email.com"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('password')}
                  disabled={isLoading || !email}
                  className="flex w-full justify-center rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors disabled:opacity-50"
                >
                  Continue
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium leading-6 text-text-main-light dark:text-text-main-dark" htmlFor="password">
                    Password
                  </label>
                  <div className="mt-2 relative">
                    <input
                      className="block w-full rounded-lg border-0 py-2.5 px-3 text-text-main-light dark:text-white shadow-sm ring-1 ring-inset ring-border-light dark:ring-border-dark bg-white dark:bg-[#1f2933] placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      id="password"
                      name="password"
                      placeholder="••••••••"
                      required
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => { setStep('email'); setPassword(''); }}
                    className="flex-1 justify-center rounded-lg border border-border-light dark:border-border-dark px-3 py-2.5 text-sm font-semibold leading-6 text-text-main-light dark:text-text-main-dark shadow-sm hover:bg-gray-50 dark:hover:bg-[#1f2933] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors flex items-center"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 flex justify-center rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors disabled:opacity-50"
                  >
                    Sign in
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-text-sub-light dark:text-text-sub-dark px-4">
          By clicking continue, you agree to our{' '}
          <a className="font-medium text-blue-600 hover:text-blue-700 hover:underline" href="#">
            Terms of Service
          </a>{' '}
          and{' '}
          <a className="font-medium text-blue-600 hover:text-blue-700 hover:underline" href="#">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
