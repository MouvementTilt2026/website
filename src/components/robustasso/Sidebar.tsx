import {
  ArrowRightCircle,
  ClipboardList,
  ExternalLink,
  Heart,
  Info,
  Kanban,
  LayoutDashboard,
  Menu,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { Step } from './steps';

const items = [
  { id: 'intro', label: 'A propos', icon: Info },
  { id: 'critique', label: 'Avant de commencer', icon: ShieldAlert },
  { id: 'risks', label: 'Évaluation risques', icon: ClipboardList },
  { id: 'risk_dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'kanban', label: "Leviers d'action", icon: Kanban },
  { id: 'next_steps', label: 'Et après ?', icon: ArrowRightCircle },
] as const;

interface SidebarProps {
  logo: string;
  current: Step;
  onSelect: (step: Step) => void;
}

const SidebarContent = ({ logo, current, onSelect }: SidebarProps) => (
  <>
    <div className="border-b border-white/10 p-8">
      <div className="mb-2 flex items-center gap-3">
        <img src={logo} alt="" className="h-10 w-10 rounded-xl object-cover" />
        <div>
          <p className="text-lg leading-tight font-bold tracking-tight">Robust'Asso</p>
          <p className="text-[10px] font-medium tracking-widest text-[#9DB280] uppercase">
            Mouvement Tilt
          </p>
        </div>
      </div>
    </div>

    <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto p-4" aria-label="Étapes">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          type="button"
          key={id}
          onClick={() => onSelect(id)}
          aria-current={current === id ? 'step' : undefined}
          className={`group flex w-full items-center space-x-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
            current === id
              ? 'bg-[#C3FD97] text-[#1A2F2F] shadow-lg shadow-[#C3FD97]/10'
              : 'text-white/60 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Icon
            size={18}
            className={`shrink-0 transition-transform duration-200 ${current === id ? 'scale-110' : 'group-hover:scale-110'}`}
          />
          <span className="text-xs font-bold tracking-wide uppercase">{label}</span>
        </button>
      ))}
    </nav>

    <div className="space-y-3 border-t border-white/10 bg-black/10 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E18392]/20">
          <Heart size={14} className="text-[#E18392]" />
        </div>
        <div>
          <span className="block text-[10px] font-medium text-white/40">
            Auto-diagnostic Robust'Asso
          </span>
          <span className="block text-[10px] font-bold text-[#C3FD97]">Version 2026</span>
        </div>
      </div>
      <a
        href="https://www.mouvement-tilt.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[10px] text-white/40 transition-colors hover:text-white/70"
      >
        <ExternalLink size={10} /> Mentions légales
      </a>
    </div>
  </>
);

export const Sidebar = ({ logo, current, onSelect }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const select = (step: Step) => {
    onSelect(step);
    setIsOpen(false);
  };
  return (
    <>
      <button
        type="button"
        aria-label="Ouvrir le menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="no-print fixed top-4 left-4 z-60 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A2F2F] text-white md:hidden"
      >
        <Menu size={20} />
      </button>

      {isOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-60 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}
        className={`no-print fixed inset-y-0 left-0 z-70 flex w-64 transform flex-col bg-[#1A2F2F] text-white transition-[translate,visibility] duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-white/60 hover:text-white"
        >
          <X size={20} />
        </button>
        <SidebarContent logo={logo} current={current} onSelect={select} />
      </aside>

      <aside className="no-print fixed top-0 left-0 z-50 hidden h-screen w-64 flex-col bg-[#1A2F2F] text-white md:flex">
        <SidebarContent logo={logo} current={current} onSelect={select} />
      </aside>
    </>
  );
};
