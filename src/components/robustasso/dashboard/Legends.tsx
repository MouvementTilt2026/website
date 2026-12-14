const box =
  'flex w-full max-w-md flex-wrap items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3';
const caption = 'text-[9px] font-bold text-slate-400 uppercase';

const backgrounds = [
  { color: 'bg-[#DEF6E1]', label: 'Faible' },
  { color: 'bg-[#C9DCB0]', label: 'Modéré' },
  { color: 'bg-[#F7BD61]', label: 'Élevé' },
  { color: 'bg-[#CF3266]', label: 'Critique' },
];

const sizes = [
  { size: 'h-6 w-6', label: 'Critique (1)' },
  { size: 'h-5 w-5', label: 'Vulnérable (2)' },
  { size: 'h-3.5 w-3.5', label: 'Sous Contrôle (3)' },
  { size: 'h-2 w-2', label: 'Sécurisé (4)' },
];

export const Legends = () => (
  <div className="flex flex-col items-center gap-3 pt-6">
    <div className={box}>
      <span className={caption}>Fond des cases :</span>
      <div className="flex flex-wrap items-center gap-4">
        {backgrounds.map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`h-3 w-3 rounded ${color}`} />
            <span className="text-[9px] font-bold text-slate-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
    <div className={box}>
      <span className={caption}>Taille du point = niveau de maturité :</span>
      <div className="flex flex-wrap items-center gap-3">
        {sizes.map(({ size, label }) => (
          <div key={label} className="flex items-center gap-1">
            <div className={`rounded-full bg-slate-400 ${size}`} />{' '}
            <span className="text-[9px]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
