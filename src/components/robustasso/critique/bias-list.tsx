import { AlertTriangle, CheckCircle2, Clock, ShieldCheck, Target, Zap } from 'lucide-react';

export const biases = [
  {
    title: "Biais d'optimisme",
    desc: 'Tendance à sous-estimer les risques et surestimer les capacités de réussite.',
    icon: <Zap size={18} className="text-[#D09639]" />,
    advice:
      "Conseil : Sollicitez un regard extérieur neutre ou jouez délibérément l'avocat du diable pour identifier les obstacles potentiels.",
  },
  {
    title: 'Biais de statu quo',
    desc: "Tendance à préférer que les choses restent telles qu'elles sont, freinant ainsi l'évolution de l'organisation.",
    icon: <ShieldCheck size={18} className="text-[#335353]" />,
    advice:
      "Conseil : Demandez-vous : 'Si nous devions créer cette structure aujourd'hui, ferions-nous les choses de cette manière ?'",
  },
  {
    title: 'Biais de confirmation',
    desc: 'Chercher uniquement les informations qui confirment nos croyances actuelles.',
    icon: <CheckCircle2 size={18} className="text-[#BC5B2E]" />,
    advice:
      "Conseil : Recherchez activement des preuves contradictoires et interrogez ceux qui ont un avis divergent au sein de l'équipe.",
  },
  {
    title: 'Biais de disponibilité',
    desc: "Donner plus d'importance aux informations récentes ou marquantes.",
    icon: <Clock size={18} className="text-[#5A7878]" />,
    advice:
      'Conseil : Appuyez-vous sur des données factuelles et historiques (rapports, bilans) plutôt que sur vos seuls souvenirs récents.',
  },
  {
    title: "Biais d'ancrage",
    desc: 'Se fier trop lourdement à la première information reçue pour décider.',
    icon: <Target size={18} className="text-[#E18392]" />,
    advice:
      "Conseil : Prenez le temps de collecter plusieurs sources d'information avant de fixer votre jugement définitif.",
  },
  {
    title: 'Biais de groupe',
    desc: "Tendance à privilégier l'harmonie du groupe au détriment d'une évaluation critique et objective.",
    icon: <AlertTriangle size={18} className="text-[#D09639]" />,
    advice:
      "Conseil : Encouragez la contradiction constructive et assurez-vous que les voix minoritaires sont entendues lors de l'évaluation.",
  },
];
