import { ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import type { TeamMember } from '../../../domain/robustasso/team';
import type { Step } from '../steps';
import { AboutTilt, type AboutImages } from './AboutTilt';
import { Journey } from './Journey';

export const Intro = ({
  images,
  team,
  onStart,
}: {
  images: AboutImages;
  team: TeamMember[];
  onStart: (step: Step) => void;
}) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 mx-auto max-w-4xl space-y-8 p-4 duration-700 md:p-8">
    <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-xs md:p-10">
      <div className="absolute top-0 right-0 -mt-32 -mr-32 h-64 w-64 rounded-full bg-[#C3FD97]/10 blur-3xl"></div>
      <div className="relative z-10">
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-[#1A2F2F] md:text-5xl">
          Robust'Asso
        </h1>
        <p className="mb-10 text-lg leading-relaxed text-slate-600 md:text-xl">
          Bienvenue dans l'outil d'auto-diagnostic du{' '}
          <span className="font-semibold text-[#1A2F2F]">Mouvement Tilt</span>. Cet outil est conçu
          pour aider les associations à diagnostiquer leur robustesse et les fondations à outiller
          les associations, de manière accessible et autonome.
        </p>

        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#1A2F2F] md:text-2xl">
              <Info className="text-[#335353]" /> Le Mouvement Tilt
            </h2>
            <p className="leading-relaxed text-slate-600">
              Grâce au soutien de la communauté philanthrope, le Mouvement Tilt élabore et déploie
              des outils, des méthodes et des parcours d'accompagnement dédiés à la transformation
              écologique des associations, accessibles gratuitement à tous les acteurs de l'intérêt
              général.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#1A2F2F] md:text-2xl">
              <ShieldCheck className="text-[#335353]" /> Pourquoi ce diagnostic ?
            </h2>
            <ul className="space-y-2 text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 shrink-0 text-[#9DB280]" size={18} />
                <span>Diagnostiquer la robustesse de votre structure.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 shrink-0 text-[#9DB280]" size={18} />
                <span>Favoriser l'identification des besoins prioritaires.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 shrink-0 text-[#9DB280]" size={18} />
                <span>Contribuer au pouvoir d'agir des acteurs de l'intérêt général.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          <Journey onStart={onStart} />
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onStart('critique')}
            className="group flex items-center gap-3 rounded-2xl bg-[#1A2F2F] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-slate-200 transition-all hover:bg-[#2A4F4F] md:px-10 md:py-5"
          >
            Commencer l'autodiagnostic{' '}
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <AboutTilt images={images} team={team} />
      </div>
    </div>
  </div>
);
