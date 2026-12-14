import { ArrowRight } from 'lucide-react';

export type TeamImages = Record<'founder' | 'programmeLead' | 'trainer', string>;

const members: {
  name: string;
  role: string;
  linkedin: string;
  contactReason: string;
  image: keyof TeamImages;
}[] = [
  {
    name: 'Membre 1',
    role: 'Fondatrice du Mouvement Tilt',
    linkedin: 'https://www.linkedin.com/company/mouvement-tilt/',
    contactReason:
      'la contacter si vous avez des questions en tant que fondation / fonds de dotation ou si vous souhaitez devenir partenaire (mécénat de compétences, relai médias, etc.)',
    image: 'founder',
  },
  {
    name: 'Membre 2',
    role: 'Responsable du programme',
    linkedin: 'https://www.linkedin.com/company/mouvement-tilt/',
    contactReason:
      "la contacter si vous avez des questions en tant qu'association et sur les contenus de cet outil d'autodiag",
    image: 'programmeLead',
  },
  {
    name: 'Membre 3',
    role: 'Consultante et formatrice',
    linkedin: 'https://www.linkedin.com/company/mouvement-tilt/',
    contactReason:
      "la contacter si vous avez des questions sur l'ingénierie et la conception d'outil d'autodiag personnalisé",
    image: 'trainer',
  },
];

export const Team = ({ images }: { images: TeamImages }) => (
  <div>
    <h3 className="mb-4 text-lg font-bold text-[#1A2F2F]">L'équipe Tilt</h3>
    <div className="space-y-8">
      <p className="font-medium text-slate-500">Les visages derrière Robust'Asso</p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {members.map((member) => (
          <div
            key={member.name}
            className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xs transition-all duration-300 hover:shadow-xl"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={images[member.image]}
                alt={member.name}
                className="h-full w-full scale-105 object-cover grayscale transition-all duration-500 group-hover:scale-100 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 flex items-end bg-linear-to-t from-[#1A2F2F]/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full translate-y-4 transform items-center justify-center gap-2 rounded-xl bg-[#C3FD97] py-3 font-bold text-[#1A2F2F] transition-transform duration-300 group-hover:translate-y-0"
                >
                  <ArrowRight size={18} /> Profil LinkedIn
                </a>
              </div>
            </div>
            <div className="flex flex-1 flex-col space-y-3 p-6">
              <div>
                <h4 className="mb-1 text-lg font-bold text-[#1A2F2F]">{member.name}</h4>
                <p className="text-[10px] font-bold tracking-widest text-[#9DB280] uppercase">
                  {member.role}
                </p>
              </div>
              <p className="text-[10px] text-slate-400 italic">Crédit photo</p>
              <div className="mt-auto rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <ArrowRight size={16} className="mt-1 shrink-0 text-[#BC5B2E]" />
                  <p className="text-xs leading-relaxed font-medium text-slate-600">
                    {member.contactReason}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
