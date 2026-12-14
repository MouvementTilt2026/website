import { Globe, Mail } from 'lucide-react';

const today = () => new Date().toLocaleDateString('fr-FR');
const link =
  'flex items-center gap-2 text-xs font-medium transition-colors hover:text-[#1A2F2F] md:text-sm';

export const PageFooter = ({ source }: { source: string }) => (
  <>
    <footer className="no-print mt-12 flex flex-col items-center justify-between gap-2 border-t border-slate-100 bg-white/80 p-4 text-sm text-slate-500 backdrop-blur-md md:flex-row md:p-6">
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => {
            // Assembled on click so that address harvesters do not find it.
            window.location.href = ['mai', 'lto:info', '@', 'mouvement-tilt.com'].join('');
          }}
          className={link}
        >
          <Mail size={16} className="text-[#335353]" /> info@mouvement-tilt.com
        </button>
        <a
          href="https://mouvement-tilt.com/"
          target="_blank"
          rel="noopener noreferrer"
          className={link}
        >
          <Globe size={16} className="text-[#335353]" /> mouvement-tilt.com
        </a>
        <span className="text-xs text-slate-400">Date : {today()}</span>
      </div>
      <div className="hidden font-bold tracking-tight text-[#1A2F2F] md:block">
        Robust'Asso <span className="mx-2 font-normal text-slate-400">|</span> Mouvement Tilt
      </div>
    </footer>

    <div className="fixed right-0 bottom-0 left-0 hidden border-t border-slate-200 p-8 text-xs text-slate-500 print:block">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-[#1A2F2F]">Robust'Asso | Mouvement Tilt</p>
          <p>info@mouvement-tilt.com | mouvement-tilt.com</p>
        </div>
        <div className="text-right">
          <p>
            Document généré le : {today()} | source : {source}
          </p>
          <p>Auto-diagnostic de robustesse associative</p>
        </div>
      </div>
    </div>
  </>
);
