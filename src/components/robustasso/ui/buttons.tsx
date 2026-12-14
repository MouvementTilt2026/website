import { ArrowRight, FileSpreadsheet } from 'lucide-react';
import type { ReactNode } from 'react';

export const ExcelButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="no-print flex shrink-0 items-center gap-2 rounded-xl bg-[#9DB280] px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#8DA270]"
  >
    <FileSpreadsheet size={18} /> Excel
  </button>
);

export const PdfButton = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <button
    type="button"
    onClick={onClick}
    className="no-print flex shrink-0 items-center gap-2 rounded-xl bg-[#1A2F2F] px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#335353]"
  >
    {children} PDF
  </button>
);

export const NextButton = ({
  onClick,
  className,
  children,
}: {
  onClick: () => void;
  className: string;
  children: ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex shrink-0 items-center gap-2 rounded-xl px-8 py-4 font-bold transition-all ${className}`}
  >
    {children} <ArrowRight size={18} />
  </button>
);
