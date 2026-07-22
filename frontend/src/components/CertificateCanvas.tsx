import React, { useRef } from 'react';
import { Award, Download, ShieldCheck } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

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

  const handleDownloadPDF = async () => {
    if (!certRef.current) return;
    const canvas = await html2canvas(certRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('landscape', 'mm', 'a4');
    pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
    pdf.save(`Certificate_${certificateNumber}.pdf`);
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
        className={`w-full aspect-[1.414/1] p-8 rounded-2xl border-4 shadow-2xl relative flex flex-col justify-between overflow-hidden transition-all duration-300 ${themeClasses}`}
      >
        {/* Decorative corner flourishes */}
        <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-amber-400 opacity-60"></div>
        <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-amber-400 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-amber-400 opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-amber-400 opacity-60"></div>

        {/* Certificate Header */}
        <div className="text-center space-y-2 mt-4">
          <div className="inline-flex items-center space-x-2 text-amber-400 font-bold uppercase tracking-widest text-xs">
            <Award className="w-5 h-5 animate-pulse" />
            <span>Official Certificate of Excellence</span>
          </div>
          <h2 className={`text-3xl font-extrabold tracking-tight ${isLight ? 'text-amber-800' : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200'}`}>
            CERTIFICATE OF PARTICIPATION
          </h2>
          <p className={`text-xs ${subTextColorClass}`}>This certificate is proudly awarded to</p>
        </div>

        {/* Recipient Name */}
        <div className="text-center my-4">
          <h1 className={`text-4xl font-black underline decoration-amber-500/50 decoration-2 underline-offset-8 ${textColorClass}`}>
            {recipientName || 'Participant Name'}
          </h1>
          <p className={`text-xs mt-4 max-w-lg mx-auto ${subTextColorClass}`}>
            for successfully participating and demonstrating outstanding skill in <strong className={isLight ? 'text-amber-900 font-extrabold' : 'text-amber-300'}>{eventTitle || 'Event Title'}</strong>.
          </p>
        </div>

        {/* Footer & Digital Signature */}
        <div className={`flex items-end justify-between border-t ${isLight ? 'border-amber-300/80' : 'border-slate-700/60'} pt-4`}>
          <div className="text-left space-y-1">
            <p className={`text-[10px] ${subTextColorClass}`}>Issued On: {issueDate}</p>
            <p className="text-[10px] font-mono text-amber-500 font-bold">ID: {certificateNumber}</p>
          </div>

          <div className="flex items-center space-x-2 text-emerald-500 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span className="font-mono text-[10px]">Verified: {(signature || 'SIG-DEFAULT').substring(0, 16)}</span>
          </div>

          <div className="text-right">
            <div className={`min-w-[140px] border-b ${isLight ? 'border-amber-700 text-amber-900' : 'border-amber-400 text-amber-200'} font-serif italic text-sm text-center pb-1 px-2`}>
              {signatoryName || 'Dr. Alex Rivera (Organizer)'}
            </div>
            <p className={`text-[10px] mt-1 ${subTextColorClass}`}>Authorized Signatory / Organizer</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleDownloadPDF}
        className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold rounded-xl hover:opacity-95 transition-opacity flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20"
      >
        <Download className="w-4 h-4" />
        <span>Download High-Res PDF Certificate</span>
      </button>
    </div>
  );
};
