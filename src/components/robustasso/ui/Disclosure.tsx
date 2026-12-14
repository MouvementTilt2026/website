import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface DisclosureProps {
  header: ReactNode;
  children: ReactNode;
  className?: string;
  buttonClassName?: string;
  chevronSize?: number;
}

const defaultBox = 'overflow-hidden rounded-2xl border border-slate-100 bg-white';
const defaultButton =
  'flex w-full items-center justify-between gap-3 p-5 transition-colors hover:bg-slate-50 md:p-6';

export const Disclosure = ({
  header,
  children,
  className = defaultBox,
  buttonClassName = defaultButton,
  chevronSize = 24,
}: DisclosureProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const Chevron = isOpen ? ChevronUp : ChevronDown;
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={buttonClassName}
      >
        {header}
        <Chevron size={chevronSize} className="shrink-0 text-slate-400" />
      </button>
      {isOpen && children}
    </div>
  );
};
