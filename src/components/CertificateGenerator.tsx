import React, { useRef } from 'react';
import { EventRegistration } from '../types';
import { Download, Award, ShieldCheck, X } from 'lucide-react';

interface Props {
  registration: EventRegistration;
  onClose: () => void;
}

export default function CertificateGenerator({ registration, onClose }: Props) {
  const certRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    // Printable window / download trigger
    const printContent = certRef.current?.innerHTML;
    const windowUrl = window.open('', '', 'width=900,height=650');
    if (windowUrl && printContent) {
      windowUrl.document.write(`
        <html>
          <head>
            <title>Certificate of Participation - ${registration.studentName}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              @media print {
                body { -webkit-print-color-adjust: exact; }
              }
            </style>
          </head>
          <body class="bg-gray-900 p-8 flex items-center justify-center min-h-screen">
            ${printContent}
            <script>
              setTimeout(() => { window.print(); window.close(); }, 800);
            </script>
          </body>
        </html>
      `);
      windowUrl.document.close();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative max-w-4xl w-full bg-gray-900 rounded-2xl border border-gray-800 p-6 shadow-2xl">
        
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-4">
          <div className="flex items-center gap-2 text-vidyut-purple font-bold text-lg">
            <Award className="w-6 h-6 text-yellow-400" />
            Official Certificate Preview
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-vidyut-purple text-white font-medium hover:bg-vidyut-purple/90 transition text-sm shadow-md"
            >
              <Download className="w-4 h-4" />
              Download PDF / Print
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-gray-800 text-gray-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Card Content */}
        <div ref={certRef} className="w-full">
          <div className="relative w-full aspect-[1.414/1] bg-gradient-to-br from-gray-950 via-gray-900 to-black p-8 sm:p-12 rounded-2xl border-4 border-amber-500/40 text-center flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            {/* Watermark / Background Accent */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            {/* Header */}
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 text-amber-400 font-extrabold text-sm uppercase tracking-widest mb-1">
                <ShieldCheck className="w-5 h-5" />
                MIT ADT University • Department of Robotics & Hardware
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 tracking-tight font-serif">
                Certificate of Excellence
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm mt-1 uppercase tracking-wider">
                Vidyut Veda Technical Club
              </p>
            </div>

            {/* Body */}
            <div className="relative z-10 my-4 space-y-3">
              <p className="text-gray-300 text-sm sm:text-base italic">This is proudly presented to</p>
              
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white underline decoration-amber-500/60 decoration-2 underline-offset-8">
                {registration.studentName}
              </h2>
              
              <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed pt-2">
                for active participation and successful completion of the technical event
              </p>

              <h3 className="text-lg sm:text-2xl font-bold text-vidyut-pink">
                "{registration.eventTitle || 'Vidyut Veda Workshop'}"
              </h3>

              <div className="flex justify-center gap-4 text-xs text-gray-400 pt-1 font-mono">
                <span>PRN: {registration.prn}</span>
                <span>•</span>
                <span>Branch: {registration.department}</span>
              </div>
            </div>

            {/* Footer Signatures */}
            <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-amber-500/30 pt-6 text-center text-xs">
              <div>
                <div className="text-amber-300 font-serif italic text-base">Tanay Kulkarni</div>
                <div className="text-gray-400 text-[10px] font-semibold uppercase">Club President</div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="w-10 h-10 rounded-full border border-amber-400/50 flex items-center justify-center text-amber-400 bg-amber-500/10">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-[9px] text-gray-500 mt-1 font-mono">ID: {registration.id}</div>
              </div>

              <div>
                <div className="text-amber-300 font-serif italic text-base">Faculty Advisor</div>
                <div className="text-gray-400 text-[10px] font-semibold uppercase">MIT ADT University</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
