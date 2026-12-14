import { restoreEvaluation, type Evaluation } from './evaluation';

const prefix = '#transfer=';
const maxLength = 100_000;

export interface StoredEvaluation {
  risks: unknown;
  levers: unknown;
}

export const encodeTransfer = ({ risks, levers }: StoredEvaluation) => {
  const bytes = new TextEncoder().encode(JSON.stringify({ risks, levers }));
  return prefix + encodeURIComponent(btoa(String.fromCharCode(...bytes)));
};

export const isTransfer = (hash: string) => hash.startsWith(prefix);

export const decodeTransfer = (hash: string): Evaluation | undefined => {
  if (!isTransfer(hash) || hash.length > maxLength) return undefined;
  try {
    const binary = atob(decodeURIComponent(hash.slice(prefix.length)));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const { risks, levers } = JSON.parse(new TextDecoder().decode(bytes));
    return restoreEvaluation(risks, levers);
  } catch {
    return undefined;
  }
};
