import { Globe } from 'lucide-react';
import { useState } from 'react';
import { Disclosure } from '../ui/Disclosure';

const groups = [
  {
    title: 'Périmètre organisationnel',
    heading: 'text-[#BC5B2E]',
    badge: 'bg-[#BC5B2E]/10',
    selected: 'border-[#BC5B2E] bg-[#BC5B2E]/5 shadow-xs',
    options: [
      {
        value: 'global',
        label: 'Global / Institutionnel',
        desc: "L'association dans son ensemble.",
      },
      {
        value: 'poles',
        label: 'Pôle spécifique pérenne',
        desc: 'Un de vos départements spécifique.',
      },
      { value: 'unites', label: 'Projet ou activité spécifique', desc: 'Lié à une équipe projet.' },
    ],
  },
  {
    title: 'Périmètre géographique',
    heading: 'text-[#D09639]',
    badge: 'bg-[#D09639]/10',
    selected: 'border-[#D09639] bg-[#D09639]/5 shadow-xs',
    options: [
      {
        value: 'local',
        label: 'Local & Régional',
        desc: 'Une de vos antennes ou une implantation spécifique.',
      },
      { value: 'national', label: 'National', desc: 'Le siège et ses différentes antennes.' },
      {
        value: 'international',
        label: 'Européen & International',
        desc: 'Évaluation plus difficile à réaliser, nous vous conseillons de faire plusieurs évaluations par échelle nationale.',
      },
    ],
  },
  {
    title: 'Périmètre de concertation',
    heading: 'text-[#9DB280]',
    badge: 'bg-[#9DB280]/10',
    selected: 'border-[#9DB280] bg-[#9DB280]/5 shadow-xs',
    options: [
      {
        value: 'individuelle',
        label: 'Évaluation individuelle',
        desc: "\"J'ai fait l'évaluation seul(e)\" — Vision d'expert ou de terrain, rapide mais potentiellement subjective.",
      },
      {
        value: 'collaborative',
        label: 'Évaluation collaborative',
        desc: '"J\'ai fait l\'évaluation avec des collègues" — Regards croisés entre pairs pour limiter les angles morts.',
      },
      {
        value: 'elargie',
        label: 'Évaluation élargie',
        desc: '"J\'ai fait l\'évaluation avec mon équipe, ma gouvernance, etc." — Consensus stratégique impliquant décideurs et parties prenantes.',
      },
    ],
  },
];

export const ScopeSelector = () => {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const toggle = (title: string, value: string) =>
    setChoices((previous) => ({ ...previous, [title]: previous[title] === value ? '' : value }));
  return (
    <Disclosure
      className="mb-6 overflow-hidden rounded-2xl border border-slate-100 bg-white"
      header={
        <div className="flex items-center gap-3">
          <Globe className="text-[#9DB280]" size={24} />
          <h3 className="text-lg font-bold text-[#1A2F2F] md:text-xl">
            Définir le périmètre de votre évaluation
          </h3>
        </div>
      }
    >
      <div className="space-y-6 px-5 pb-6 md:px-6">
        {groups.map((group, index) => (
          <div key={group.title} className="space-y-3">
            <h4 className={`flex items-center gap-2 text-base font-bold ${group.heading}`}>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${group.badge}`}
              >
                {index + 1}
              </span>
              {group.title}
            </h4>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {group.options.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  aria-pressed={choices[group.title] === item.value}
                  onClick={() => toggle(group.title, item.value)}
                  className={`rounded-2xl border-2 p-4 text-left transition-all ${
                    choices[group.title] === item.value
                      ? group.selected
                      : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <span className="mb-1 block text-sm font-bold text-[#1A2F2F]">{item.label}</span>
                  <p className="text-xs leading-tight text-slate-500">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Disclosure>
  );
};
