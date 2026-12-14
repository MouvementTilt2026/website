import {
  ArrowRightCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageSquareHeart,
} from 'lucide-react';
import type { ReactNode } from 'react';

export const NextSteps = ({ printable }: { printable: ReactNode }) => (
  <div className="mx-auto max-w-4xl space-y-12 pb-20">
    <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-xs md:p-12">
      <div className="no-print absolute top-0 right-0 -mt-48 -mr-48 h-96 w-96 rounded-full bg-[#C3FD97]/10 blur-3xl" />

      <div className="no-print relative z-10 mb-16 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#C3FD97] text-[#1A2F2F]">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A2F2F] md:text-4xl">
          Diagnostic terminé !
        </h2>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-500 md:text-lg">
          Félicitations, vous avez complété votre auto-diagnostic Robust'Asso. Voici les prochaines
          étapes pour conserver, valoriser et approfondir votre analyse.
        </p>
      </div>

      <div className="no-print mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="group flex flex-col items-center rounded-3xl border border-slate-100 bg-slate-50 p-8 text-center transition-all hover:shadow-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C3FD97] text-[#1A2F2F] transition-transform group-hover:scale-110">
            <BookOpen size={24} />
          </div>
          <h3 className="mb-3 text-base font-bold text-[#1A2F2F]">
            Approfondissez votre diagnostic avec les accompagnements et ressources Tilt.
          </h3>
          <p className="mb-6 flex-1 text-sm text-slate-500">
            Accéder à nos ressources ouvertes à tous et découvrez les accompagnements existants.
          </p>
          <a
            href="https://ressources.mouvement-tilt.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D8FFBA] py-3 text-sm font-bold text-[#1A2F2F] transition-all hover:bg-[#C3FD97]"
          >
            Voir nos ressources <ExternalLink size={12} />
          </a>
        </div>

        <div className="group flex flex-col items-center rounded-3xl border border-slate-100 bg-slate-50 p-8 text-center transition-all hover:shadow-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E07C4E] text-white transition-transform group-hover:scale-110">
            <MessageSquareHeart size={24} />
          </div>
          <h3 className="mb-3 text-base font-bold text-[#1A2F2F]">Votre avis nous intéresse</h3>
          <p className="mb-6 flex-1 text-sm text-slate-500">
            Aidez-nous à améliorer cet outil en répondant à notre court questionnaire.
          </p>
          <a
            href="https://haphfh3nbbo.typeform.com/to/wnrow7h0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E07C4E] py-3 text-sm font-bold text-white transition-all hover:opacity-90"
          >
            Donner mon avis <ArrowRightCircle size={16} />
          </a>
        </div>

        <div className="group flex flex-col items-center rounded-3xl border border-slate-100 bg-slate-50 p-8 text-center transition-all hover:shadow-lg">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#335353] text-white transition-transform group-hover:scale-110">
            <Mail size={24} />
          </div>
          <h3 className="mb-3 text-base font-bold text-[#1A2F2F]">
            Pour échanger sur vos besoins, contactez-nous
          </h3>
          <p className="mb-6 flex-1 text-sm text-slate-500">
            Échangez avec notre équipe pour approfondir votre diagnostic et identifier vos besoins
            prioritaires.
          </p>
          <a
            href="https://haphfh3nbbo.typeform.com/to/iua0TPuS"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#335353] py-3 text-sm font-bold text-white transition-all hover:bg-[#244040]"
          >
            <Mail size={14} /> Nous contacter
          </a>
        </div>
      </div>

      <div className="mt-20 hidden space-y-20 print:block">{printable}</div>
    </div>
  </div>
);
