import { BookOpen, Compass, Heart, Leaf, RefreshCw, Rocket, Target, Users } from 'lucide-react';

export const Mission = () => (
  <>
    <div>
      <h3 className="mb-4 text-lg font-bold text-[#1A2F2F]">Notre vision & notre mission</h3>
      <div className="space-y-8 rounded-3xl border border-slate-100 bg-slate-50 p-6 md:p-8">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1A2F2F] text-[#C3FD97]">
              <Rocket size={24} />
            </div>
            <p className="leading-relaxed text-slate-600">
              Promouvoir un modèle d'engagement systémique, où la dimension environnementale devient
              l'affaire de tous les acteurs et de toutes les causes de l'intérêt général,{' '}
              <strong className="text-[#1A2F2F]">
                en alliant respect des limites planétaires et réponses aux défis sociaux
              </strong>
              .
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1A2F2F] text-[#C3FD97]">
              <RefreshCw size={24} />
            </div>
            <p className="leading-relaxed text-slate-600">
              Activer le pouvoir d'agir des associations pour répondre aux grands enjeux de notre
              temps et{' '}
              <strong className="text-[#1A2F2F]">
                favoriser la soutenabilité et la robustesse des acteurs de l'intérêt général
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 className="mb-4 text-lg font-bold text-[#1A2F2F]">
        Nos valeurs qui constituent l'ADN du Mouvement Tilt
      </h3>
      <div className="space-y-6 rounded-3xl border border-[#9DB280]/20 bg-[#E1E4D1]/30 p-6 md:p-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { label: 'Gratuité', icon: Heart },
            { label: 'Open Source', icon: BookOpen },
            { label: 'Recherche-Action', icon: Target },
            { label: 'Communauté apprenante', icon: Users },
          ].map((val, i) => (
            <div key={i} className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A2F2F] text-[#C3FD97]">
                <val.icon size={28} />
              </div>
              <span className="text-sm font-bold text-[#1A2F2F]">{val.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div>
      <h3 className="mb-4 text-lg font-bold text-[#1A2F2F]">Nos actions</h3>
      <div className="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              title: 'Tilt Odyssée',
              desc: "Parcours de formation et d'accompagnement en hybride",
              icon: Compass,
            },
            {
              title: "Tilt'Envol",
              desc: "Parcours de formation et d'accompagnement en ligne",
              icon: Rocket,
            },
            {
              title: 'Journées Déclic',
              desc: 'Journées de sensibilisation aux enjeux socio-environnementaux',
              icon: Leaf,
            },
            {
              title: "La Tilt'othèque",
              desc: 'Bibliothèque de ressources open source',
              icon: Target,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5"
            >
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#335353] text-[#C3FD97]">
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="mb-1 text-base font-bold text-[#1A2F2F]">{item.title}</h4>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </>
);
