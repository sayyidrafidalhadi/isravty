import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Eye, EyeOff, LogIn, ShieldAlert } from 'lucide-react';

export default function AdminLogin() {
  const { user, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await signIn(email, password);
    } catch {
      setError('Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#000000] via-[#000000] to-[#0F3D22] dark:from-[#111111] dark:via-[#111111] dark:to-[#0a2a18] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-2xl bg-white dark:bg-black overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-[#000000] dark:bg-white mb-4">
              <ShieldAlert className="size-7 text-white dark:text-black" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A1A1A] dark:text-[#E0E0E0] mb-1">
              ISRA Admin
            </h1>
            <p className="text-sm text-[#666666]">
              Sign in to access the admin dashboard
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
              <span className="size-1.5 bg-red-500 rounded-full shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">
                Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@isravty.com"
                required
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[#1A1A1A] dark:text-[#E0E0E0]">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="h-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#1A1A1A] dark:hover:text-[#E0E0E0] transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || submitting}
              className="w-full h-10 bg-[#000000] hover:bg-[#000000] text-white dark:bg-white dark:hover:bg-white dark:text-black gap-2"
            >
              {submitting ? (
                <>
                  <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="size-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="px-8 py-4 bg-[#FAFAF9] dark:bg-black border-t border-border">
          <p className="text-xs text-center text-[#666666]">
            &copy; {new Date().getFullYear()} ISRA Admin Panel. All rights reserved.
          </p>
        </div>
      </Card>
    </div>
  );
}
