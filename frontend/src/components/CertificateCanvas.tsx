import React, { useRef, useState } from 'react';
import { Award, Download, ShieldCheck, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useToast } from '../context/ToastContext';

interface CertificateCanvasProps {
  recipientName: string;
  eventTitle: string;
  issueDate?: string;
  certificateNumber?: string;
  signature?: string;
  signatoryName?: string;
  bgTheme?: string;
  customBgColor?: string;
}

export const CertificateCanvas: React.FC<CertificateCanvasProps> = ({
  recipientName,
  eventTitle,
  issueDate = 'July 22, 2026',
  certificateNumber = 'CERT-99824A12B',
  signature = 'SIG-4F92B710A88CE129',
  signatoryName = 'Dr. Alex Rivera (Organizer)',
  bgTheme = 'midnight',
  customBgColor = '#0f172a'
}) => {
  const certRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const { addToast } = useToast();

  const handleDownloadPDF = async () => {
    if (!certRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('landscape', 'mm', 'a4');
      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      pdf.save(`Certificate_${certificateNumber}.pdf`);
      addToast('success', 'PDF Exported', `Saved as Certificate_${certificateNumber}.pdf`);
    } catch (err) {
      addToast('error', 'Download Failed', 'Could not generate PDF export.');
    } finally {
      setDownloading(false);
    }
  };

  // Determine theme background style and text colors
  let themeClasses = 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border-amber-500/40';
  let textColorClass = 'text-white';
  let subTextColorClass = 'text-slate-300';
  let isLight = false;

  if (bgTheme === 'emerald') {
    themeClasses = 'bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 text-white border-yellow-400/50';
  } else if (bgTheme === 'ruby') {
    themeClasses = 'bg-gradient-to-br from-rose-950 via-purple-950 to-slate-900 text-white border-amber-400/50';
  } else if (bgTheme === 'obsidian') {
    themeClasses = 'bg-gradient-to-br from-black via-zinc-950 to-black text-amber-100 border-amber-400';
  } else if (bgTheme === 'classic') {
    themeClasses = 'bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100 text-slate-900 border-amber-600 shadow-xl';
    textColorClass = 'text-slate-900';
    subTextColorClass = 'text-slate-700';
    isLight = true;
  } else if (bgTheme === 'custom') {
    themeClasses = 'text-white border-amber-500/40';
  }

  return (
    <div className="space-y-4">
      {/* Certificate Frame Preview */}
      <div
        ref={certRef}
        style={bgTheme === 'custom' ? { backgroundColor: customBgColor } : undefined}
        className={`w-full aspect-[1.414/1] p-6 sm:p-8 rounded-2xl border-4 shadow-2xl relative flex flex-col justify-between overflow-hidden transition-all duration-300 ${themeClasses}`}
      >
        {/* Decorative corner flourishes */}
        <div className="absolute top-0 left-0 w-16 sm:w-24 h-16 sm:h-24 border-t-4 border-l-4 border-amber-400/60 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 border-t-4 border-r-4 border-amber-400/60 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-16 sm:w-24 h-16 sm:h-24 border-b-4 border-l-4 border-amber-400/60 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 sm:w-24 h-16 sm:h-24 border-b-4 border-r-4 border-amber-400/60 pointer-events-none" />

        {/* Certificate Header */}
        <div className="text-center space-y-1.5 mt-2">
          <div className="inline-flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
            <Award className="w-4 h-4 animate-pulse" />
            <span>Official Certificate of Excellence</span>
          </div>
          <h2 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight ${isLight ? 'text-amber-800' : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200'}`}>
            CERTIFICATE OF PARTICIPATION
          </h2>
          <p className={`text-[10px] sm:text-xs ${subTextColorClass}`}>This certificate is proudly awarded to</p>
        </div>

        {/* Recipient Name */}
        <div className="text-center my-2 sm:my-4">
          <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-black underline decoration-amber-500/50 decoration-2 underline-offset-8 ${textColorClass}`}>
            {recipientName || 'Participant Name'}
          </h1>
          <p className={`text-[11px] sm:text-xs mt-3 sm:mt-4 max-w-lg mx-auto leading-relaxed ${subTextColorClass}`}>
            for successfully participating and demonstrating outstanding skill in <strong className={isLight ? 'text-amber-900 font-extrabold' : 'text-amber-300'}>{eventTitle || 'Event Title'}</strong>.
          </p>
        </div>

        {/* Footer & Digital Signature */}
        <div className={`flex items-end justify-between border-t ${isLight ? 'border-amber-300/80' : 'border-slate-700/60'} pt-3 sm:pt-4`}>
          <div className="text-left space-y-0.5">
            <p className={`text-[9px] sm:text-[10px] ${subTextColorClass}`}>Issued: {issueDate}</p>
            <p className="text-[9px] sm:text-[10px] font-mono text-amber-500 font-bold">{certificateNumber}</p>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-emerald-500 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px]">Verified: {(signature || 'SIG-DEFAULT').substring(0, 14)}</span>
          </div>

          <div className="text-right">
            <div className={`min-w-[120px] sm:min-w-[140px] border-b ${isLight ? 'border-amber-700 text-amber-900' : 'border-amber-400 text-amber-200'} font-serif italic text-xs sm:text-sm text-center pb-0.5 px-2`}>
              {signatoryName || 'Dr. Alex Rivera (Organizer)'}
            </div>
            <p className={`text-[9px] sm:text-[10px] mt-0.5 ${subTextColorClass}`}>Authorized Signatory</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleDownloadPDF}
        disabled={downloading}
        className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all btn-press disabled:opacity-60"
      >
        {downloading ? (
          <><Loader2 className="w-4 h-4 animate-spin text-slate-950" /><span>Generating PDF...</span></>
        ) : (
          <><Download className="w-4 h-4" /><span>Download High-Resolution PDF Certificate</span></>
        )}
      </button>
    </div>
  );
};
