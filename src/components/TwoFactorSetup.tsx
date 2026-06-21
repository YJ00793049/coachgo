// ─── Optional two-factor authentication for coaches ─────────────────────────
// Uses Firebase Auth's built-in phone-based multi-factor enrollment. Coaches
// manage sensitive profile data, so we offer (but never require) a second
// security layer. Requires Phone MFA to be enabled on the Firebase project.

import { useState, useEffect, useRef } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import {
  multiFactor, PhoneAuthProvider, PhoneMultiFactorGenerator, RecaptchaVerifier,
} from 'firebase/auth';
import { ShieldCheck, Loader2, Lock } from 'lucide-react';
import { auth } from '../firebase';

const cardStyle = { background: 'var(--card-cream)', border: '1px solid var(--line)' };
const iconStyle = { background: 'rgba(27,24,19,0.1)', color: '#1B1813' };
const inputStyle = { background: '#FFFFFF', border: '1px solid rgba(27,24,19,0.16)', color: '#1B1813' };

export default function TwoFactorSetup() {
  const [user] = useAuthState(auth);
  const [enrolled, setEnrolled] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'code'>('idle');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (user) setEnrolled(multiFactor(user).enrolledFactors.length > 0);
  }, [user]);

  useEffect(() => () => { try { recaptchaRef.current?.clear(); } catch { /* ignore */ } }, []);

  const startEnroll = async () => {
    if (!user || busy) return;
    setErr(''); setMsg(''); setBusy(true);
    try {
      if (!recaptchaRef.current) {
        recaptchaRef.current = new RecaptchaVerifier(auth, 'recaptcha-2fa', { size: 'invisible' });
      }
      const session = await multiFactor(user).getSession();
      const provider = new PhoneAuthProvider(auth);
      const id = await provider.verifyPhoneNumber(
        { phoneNumber: phone.trim(), session }, recaptchaRef.current,
      );
      setVerificationId(id);
      setPhase('code');
      setMsg('We sent a 6-digit code to your phone.');
    } catch (e: any) {
      setErr(e?.message || 'Could not start 2FA setup. Make sure your phone number is in international format (e.g. +1...).');
    } finally { setBusy(false); }
  };

  const confirmEnroll = async () => {
    if (!user || busy) return;
    setErr(''); setBusy(true);
    try {
      const cred = PhoneAuthProvider.credential(verificationId, code.trim());
      const assertion = PhoneMultiFactorGenerator.assertion(cred);
      await multiFactor(user).enroll(assertion, 'Phone');
      setEnrolled(true); setPhase('idle'); setMsg('Two-factor authentication enabled.');
    } catch (e: any) {
      setErr(e?.message || 'That code didn’t work. Please try again.');
    } finally { setBusy(false); }
  };

  if (!user) return null;

  return (
    <div className="rounded-3xl p-6 md:p-8" style={cardStyle}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={iconStyle}>
          <ShieldCheck size={20} />
        </div>
        <div>
          <h3 className="font-display text-xl" style={{ color: 'var(--ink)' }}>Two-Factor Authentication</h3>
          <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>Optional: Add a security layer to your coach account.</p>
        </div>
      </div>

      {enrolled ? (
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium" style={{ color: '#5E8C5A' }}>
          <ShieldCheck size={16} /> 2FA enabled ✓
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
            We'll text a 6-digit code to your phone each time you sign in.
          </p>

          {phase === 'idle' ? (
            <>
              <label htmlFor="twofa-phone" className="block text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'rgba(27,24,19,0.4)' }}>
                Mobile number
              </label>
              <input
                id="twofa-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+1 555 123 4567" autoComplete="tel"
                className="w-full rounded-xl p-3 text-sm focus:outline-none" style={inputStyle}
              />
              <button onClick={startEnroll} disabled={busy || !phone.trim()}
                className="btn-primary py-3 px-6 text-sm disabled:opacity-50 inline-flex items-center gap-2">
                {busy ? <><Loader2 size={15} className="animate-spin" /> Sending…</> : <><Lock size={15} /> Enable 2FA</>}
              </button>
            </>
          ) : (
            <>
              <label htmlFor="twofa-code" className="block text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'rgba(27,24,19,0.4)' }}>
                6-digit code
              </label>
              <input
                id="twofa-code" type="text" inputMode="numeric" value={code} onChange={e => setCode(e.target.value)}
                placeholder="123456" maxLength={6}
                className="w-full rounded-xl p-3 text-sm focus:outline-none" style={inputStyle}
              />
              <div className="flex gap-2">
                <button onClick={confirmEnroll} disabled={busy || code.trim().length < 6}
                  className="btn-primary py-3 px-6 text-sm disabled:opacity-50 inline-flex items-center gap-2">
                  {busy ? <><Loader2 size={15} className="animate-spin" /> Verifying…</> : <>Confirm code</>}
                </button>
                <button onClick={() => { setPhase('idle'); setCode(''); setErr(''); setMsg(''); }}
                  className="btn-secondary py-3 px-5 text-sm">Cancel</button>
              </div>
            </>
          )}

          {msg && <p className="text-xs" role="status" style={{ color: '#5E8C5A' }}>{msg}</p>}
          {err && <p className="text-xs" role="alert" style={{ color: '#BC5A48' }}>{err}</p>}
          {/* invisible reCAPTCHA target required by Firebase phone auth */}
          <div id="recaptcha-2fa" />
        </div>
      )}
    </div>
  );
}
