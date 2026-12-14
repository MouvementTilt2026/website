export const deployState = (run, version) => {
  if (!run) return undefined;
  if (run.status !== 'completed') return { kind: 'pending', sha: run.head_sha };
  if (run.conclusion !== 'success') return { kind: 'failed', sha: run.head_sha, url: run.html_url };
  if (version?.commit !== run.head_sha) return { kind: 'pending', sha: run.head_sha };
  return { kind: 'online', sha: run.head_sha, date: version.date };
};

const time = (date) =>
  new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date(date));

export const deployMessage = (state) =>
  ({
    pending: 'Mise en ligne en cours…',
    online: `✔ En ligne depuis ${time(state.date ?? 0)}`,
    failed: '✖ La mise en ligne a échoué. L’ancienne version reste en ligne.',
  })[state.kind];

export const repositoryOf = (config) => /\brepo:\s*['"]?([\w.-]+\/[\w.-]+)/.exec(config)?.[1];
