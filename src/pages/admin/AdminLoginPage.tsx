import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Lock, LogIn } from 'lucide-react';
import { useAuth } from '../../firebase/auth';
import { useToast } from '../../components/Toast';

export function AdminLoginPage() {
  const { user, isAdmin, authReady, adminChecked, signInWithGoogle, signInWithEmail } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (authReady && user && adminChecked && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleGoogle = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await signInWithGoogle();
      showToast('success', 'Signed in successfully.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
      setErrorMsg(msg);
      showToast('error', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmail(email, password);
      showToast('success', 'Signed in successfully.');
    } catch (err) {
      const raw = err instanceof Error ? err.message : 'Login failed.';
      const friendly = raw.includes('operation-not-allowed')
        ? 'Email/Password sign-in is not yet enabled in Firebase Console. Use Google Sign-In above, or enable Email/Password under Firebase Console → Authentication → Sign-in method.'
        : raw.includes('invalid-credential') || raw.includes('wrong-password')
          ? 'Invalid email or password.'
          : raw;
      setErrorMsg(friendly);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0B1D3A] via-[#102A56] to-[#0B1D3A] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl border border-white/20 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#102A56]">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-en text-2xl font-bold text-[#0B1D3A]">Admin Dashboard</h1>
          <p className="text-sm text-[#102A56]/70">অনুপ্রেরণা টিউটোরিয়াল হোমস</p>
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="font-en w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#102A56] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <LogIn className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
          Sign in with Google (Recommended)
        </button>

        <div className="relative flex items-center gap-3 text-xs text-[#102A56]/50">
          <span className="h-px flex-1 bg-[#102A56]/10" />
          <span className="font-en">or email & password</span>
          <span className="h-px flex-1 bg-[#102A56]/10" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="font-en block text-xs font-semibold text-[#0B1D3A] mb-1">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="font-en w-full rounded-xl border border-[#102A56]/15 px-3.5 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="font-en block text-xs font-semibold text-[#0B1D3A] mb-1">
              Password
            </label>
            <input
              id="admin-pass"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="font-en w-full rounded-xl border border-[#102A56]/15 px-3.5 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
              placeholder="••••••••"
            />
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800 leading-relaxed">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="font-en w-full rounded-xl border border-[#102A56]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign in with Email'}
          </button>
        </form>

        <p className="text-center text-xs text-[#102A56]/60 leading-relaxed">
          No public admin registration. Only authorized administrators listed in Firebase may access this dashboard.
        </p>

        <div className="pt-2 border-t border-[#102A56]/10 text-center">
          <Link to="/" className="font-en text-xs font-semibold text-[#102A56] hover:text-[#42B9F5]">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
