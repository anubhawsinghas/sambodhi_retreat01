'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import styles from './AdminDashboard.module.css';

export function AdminLoginForm({
  customCredentialsConfigured,
}: {
  customCredentialsConfigured: boolean;
}) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !payload?.ok) {
        setError(payload?.error || 'Invalid Admin ID or password.');
        setIsSubmitting(false);
        return;
      }

      router.refresh();
    } catch {
      setError('Unable to sign in right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.loginWrap}>
      <div className={styles.loginCard}>
        <div className={styles.loginBrand}>
          <Image
            src="/images/logo.webp"
            alt="Sambodhi Retreat"
            width={44}
            height={44}
            className={styles.brandLogo}
            style={{ background: '#145235', borderColor: '#dde3de' }}
          />
          <div>
            <div className={styles.brandSub} style={{ marginTop: 0, marginBottom: '0.15rem' }}>
              Admin Portal
            </div>
            <h1 className={styles.pageTitle} style={{ fontSize: '1.45rem' }}>
              Sign In
            </h1>
            <p className={styles.pageSubtitle} style={{ marginTop: '0.15rem', fontSize: '0.82rem' }}>
              Sambodhi Retreat · Bodhgaya &amp; Dhanbad
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          {error ? (
            <div className={styles.loginError} role="alert">
              {error}
            </div>
          ) : null}

          <div className={styles.fieldGroup}>
            <label htmlFor="admin-username" className={styles.fieldLabel}>
              Admin ID
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className={styles.input}
              style={{ minWidth: 0, width: '100%' }}
              placeholder="Enter Admin ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="admin-password" className={styles.fieldLabel}>
              Password
            </label>
            <div className={styles.passwordWrap}>
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                className={styles.input}
                style={{ minWidth: 0 }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`${styles.btn} ${styles.btnPrimary}`}
            style={{ justifyContent: 'center', padding: '0.72rem 1rem' }}
            disabled={isSubmitting}
          >
            <Lock size={15} />
            <span>{isSubmitting ? 'Signing In…' : 'Sign In to Admin Portal'}</span>
          </button>
        </form>

        <div className={styles.loginFooter}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: '#145235',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to Website</span>
          </Link>
          <span>
            {customCredentialsConfigured ? 'Env credentials active' : 'Default dev login'}
          </span>
        </div>
      </div>
    </div>
  );
}
