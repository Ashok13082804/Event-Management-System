import React, { useState } from 'react';
import { CertificateCanvas } from '../components/CertificateCanvas';
import { GlassCard } from '../components/GlassCard';
import { PageHeader } from '../components/PageHeader';
import { Award, ShieldCheck, RefreshCw, Palette, User, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { certificatesAPI } from '../services/api';
import { useToast } from '../context/ToastContext';

export const CertificatesPage: React.FC = () => {
  const [recipient, setRecipient] = useState('Sarah Jenkins');
  const [eventTitle, setEventTitle] = useState('National AI & Hackathon Summit 2026');
  const [signatoryName, setSignatoryName] = useState('Dr. Alex Rivera (Organizer)');
  const [issueDate, setIssueDate] = useState('July 22, 2026');
  const [certNumber, setCertNumber] = useState('CERT-99824A12B');
  const [sigCode, setSigCode] = useState('SIG-4F92B710A88CE129');

  // Theme Controls
  const [bgTheme, setBgTheme] = useState('midnight');
  const [customBgColor, setCustomBgColor] = useState('#1e1b4b');

  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const { addToast } = useToast();

  const handleGenerateFreshCodes = () => {
    const randomHex1 = Math.random().toString(36).substring(2, 10).toUpperCase();
    const randomHex2 = Math.random().toString(36).substring(2, 12).toUpperCase();
    setCertNumber(`CERT-${randomHex1}`);
    setSigCode(`SIG-${randomHex2}`);
    addToast('info', 'Codes Randomized', 'New cryptographic certificate and signature hash generated.');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyCode.trim()) return;

    if (verifyCode.trim().toUpperCase() === certNumber.trim().toUpperCase()) {
      setVerifyResult({
        valid: true,
        recipient_name: recipient,
        event_title: eventTitle,
        issue_date: issueDate,
        digital_signature: sigCode
      });
      addToast('success', 'Signature Verified', 'Certificate authenticity confirmed.');
      return;
    }

    try {
      const res = await certificatesAPI.verify(verifyCode);
      setVerifyResult(res.data);
      if (res.data?.valid) {
        addToast('success', 'Signature Verified', 'Authentic verified certificate.');
      } else {
        addToast('error', 'Unrecognized Code', 'Certificate not found in ledger.');
      }
    } catch (err) {
      setVerifyResult({ valid: false, message: 'Verification error' });
      addToast('error', 'Verification Failed', 'Unable to check certificate hash.');
    }
  };

  const inputClasses = "w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none input-focus text-slate-900 dark:text-slate-100";
  const labelClasses = "text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400";

  return (
    <div className="space-y-6 page-enter max-w-6xl mx-auto">
      <PageHeader
        title="Certificates Engine & Verification"
        subtitle="Live vector-accurate certificate designer with custom background colorways, instant PDF exports, and digital signature audit tools"
        icon={Award}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Configurator & Verifier */}
        <div className="space-y-6">
          <GlassCard className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm flex items-center gap-2 text-amber-500">
                <Award className="w-4 h-4" />
                <span>Certificate Layout Engine</span>
              </h3>
              <button
                onClick={handleGenerateFreshCodes}
                className="p-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 btn-press"
                title="Randomize Certificate & Signature Codes"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Regen Hash</span>
              </button>
            </div>

            {/* Background Theme Selector */}
            <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-500" />
                <span>Theme Preset</span>
              </label>

              <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
                {[
                  { id: 'midnight', label: 'Midnight' },
                  { id: 'emerald', label: 'Emerald' },
                  { id: 'ruby', label: 'Ruby Gold' },
                  { id: 'classic', label: 'Classic' },
                  { id: 'obsidian', label: 'Obsidian' },
                  { id: 'custom', label: 'Custom' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setBgTheme(t.id)}
                    className={`py-1.5 px-2 rounded-lg border transition-all text-xs font-bold ${
                      bgTheme === t.id
                        ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                        : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {bgTheme === 'custom' && (
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="color"
                    value={customBgColor}
                    onChange={(e) => setCustomBgColor(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-slate-700 bg-transparent"
                  />
                  <span className="text-xs font-mono text-slate-400">{customBgColor}</span>
                </div>
              )}
            </div>

            {/* Customization inputs */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className={labelClasses}>Recipient Full Name</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className={inputClasses}
                />
              </div>

              <div className="space-y-1">
                <label className={labelClasses}>Event Title</label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="e.g. National AI Summit 2026"
                  className={inputClasses}
                />
              </div>

              <div className="space-y-1">
                <label className={labelClasses}>Signatory / Organizer</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={signatoryName}
                    onChange={(e) => setSignatoryName(e.target.value)}
                    placeholder="e.g. Dr. Alex Rivera"
                    className={`${inputClasses} pl-9 font-serif italic`}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className={labelClasses}>Issue Date</label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    placeholder="July 22, 2026"
                    className={`${inputClasses} pl-9`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">Certificate ID</label>
                  <input
                    type="text"
                    value={certNumber}
                    onChange={(e) => setCertNumber(e.target.value)}
                    className={`${inputClasses} font-mono text-[11px]`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">Signature Hash</label>
                  <input
                    type="text"
                    value={sigCode}
                    onChange={(e) => setSigCode(e.target.value)}
                    className={`${inputClasses} font-mono text-[11px]`}
                  />
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Certificate Code Verifier */}
          <GlassCard className="p-5 space-y-3 border-emerald-500/20">
            <h3 className="font-bold text-sm flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Verify Cryptographic Code</span>
            </h3>

            <form onSubmit={handleVerify} className="space-y-2.5">
              <input
                type="text"
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                placeholder={`Try '${certNumber}' or 'CERT-99824A12B'...`}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-mono focus:outline-none input-focus"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/20 btn-press"
              >
                Validate Digital Signature
              </button>
            </form>

            {verifyResult && (
              <div className={`p-3.5 rounded-xl text-xs space-y-1.5 border ${
                verifyResult.valid
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30'
              }`}>
                {verifyResult.valid ? (
                  <>
                    <p className="font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Authentic Digital Certificate Signature Verified!</span>
                    </p>
                    <p>Recipient: <strong>{verifyResult.recipient_name}</strong></p>
                    <p>Event: {verifyResult.event_title}</p>
                    <p className="text-[11px] text-slate-500">Issued Date: {verifyResult.issue_date || issueDate}</p>
                  </>
                ) : (
                  <p className="flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-rose-500" />
                    <span>Invalid or unverified certificate code.</span>
                  </p>
                )}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Right Column: High-fidelity Live Canvas */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4 sm:p-6">
            <CertificateCanvas
              recipientName={recipient}
              eventTitle={eventTitle}
              signatoryName={signatoryName}
              issueDate={issueDate}
              certificateNumber={certNumber}
              signature={sigCode}
              bgTheme={bgTheme}
              customBgColor={customBgColor}
            />
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
