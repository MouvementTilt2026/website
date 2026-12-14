import { buildWorkbook, type WorkbookKind } from '../../../application/robustasso/workbooks';
import { RobustAsso, type RobustAssoImages } from '../../../components/robustasso/RobustAsso';
import type { Evaluation } from '../../../domain/robustasso/evaluation';
import type { TeamMember } from '../../../domain/robustasso/team';
import {
  loadEvaluation,
  saveEvaluation,
} from '../../../infrastructure/robustasso/evaluation-storage';

const exportWorkbook = async (kind: WorkbookKind, evaluation: Evaluation) => {
  const { saveWorkbook } = await import('../../../infrastructure/robustasso/excel-file');
  await saveWorkbook(buildWorkbook(kind, evaluation));
};

export const RobustAssoApp = (props: {
  images: RobustAssoImages;
  team: TeamMember[];
  source: string;
}) => (
  <RobustAsso
    {...props}
    load={loadEvaluation}
    save={saveEvaluation}
    exportWorkbook={exportWorkbook}
  />
);
