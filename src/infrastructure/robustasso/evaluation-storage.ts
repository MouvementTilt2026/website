import { restoreEvaluation, type Evaluation } from '../../domain/robustasso/evaluation';
import { decodeTransfer, isTransfer } from '../../domain/robustasso/transfer';

// Same keys as the former application, so that saved inputs stay readable.
const keys = { risks: 'robustasso_assessments', levers: 'robustasso_actionLevers' };

const read = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
};

export const saveEvaluation = ({ risks, levers }: Evaluation) => {
  localStorage.setItem(keys.risks, JSON.stringify(risks));
  localStorage.setItem(keys.levers, JSON.stringify(levers));
};

const hasSavedInputs = () => Object.values(keys).some((key) => localStorage.getItem(key) !== null);

const importTransfer = () => {
  if (!isTransfer(location.hash)) return;
  const transferred = hasSavedInputs() ? undefined : decodeTransfer(location.hash);
  if (transferred) saveEvaluation(transferred);
  history.replaceState(null, '', location.pathname + location.search);
};

export const loadEvaluation = () => {
  importTransfer();
  return restoreEvaluation(read(keys.risks), read(keys.levers));
};
