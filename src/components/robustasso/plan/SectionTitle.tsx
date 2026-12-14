import type { ReactNode } from 'react';

interface SectionTitleProps {
  title: string;
  badge: string;
  icon: ReactNode;
}

export const SectionTitle = ({ title, badge, icon }: SectionTitleProps) => (
  <div className="flex break-inside-avoid items-center gap-3 px-4">
    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${badge}`}>{icon}</div>
    <h4 className="text-xl font-bold text-[#1A2F2F] md:text-2xl">{title}</h4>
  </div>
);
