import { ExternalLink } from 'lucide-react';
import { Disclosure } from '../ui/Disclosure';
import { Mission } from './Mission';
import type { TeamMember } from '../../../domain/robustasso/team';
import { Team } from './Team';

export interface AboutImages {
  logo: string;
}

export const AboutTilt = ({ images, team }: { images: AboutImages; team: TeamMember[] }) => (
  <div className="mt-24 space-y-12 border-t border-slate-100 pt-16">
    <div className="flex justify-center">
      <img src={images.logo} alt="Le Mouvement Tilt" className="h-20 w-auto object-contain" />
    </div>

    <Disclosure
      header={
        <h3 className="text-lg font-bold text-[#1A2F2F] md:text-xl">À propos du Mouvement Tilt</h3>
      }
    >
      <div className="space-y-8 px-5 pb-6 md:px-6">
        <Mission />
        <Team members={team} />
      </div>
    </Disclosure>

    <div className="flex justify-center pt-4">
      <a
        href="https://www.mouvement-tilt.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-2xl bg-[#1A2F2F] px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:bg-[#2A4F4F]"
      >
        Découvrir le Mouvement Tilt <ExternalLink size={20} />
      </a>
    </div>
  </div>
);
