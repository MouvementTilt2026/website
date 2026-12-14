import { deployMessage, deployState, repositoryOf } from './deploy-status.js';

// Anonymous calls to the GitHub API are limited to 60 an hour.
const delays = { pending: 30_000, idle: 60_000 };

const create = (tag, properties) => Object.assign(document.createElement(tag), properties);

const banner = create('aside', { className: 'deploy-banner', hidden: true });
banner.setAttribute('aria-label', 'État de la mise en ligne');
const message = create('p', { role: 'status' });
const details = create('a', {
  textContent: 'Voir le détail',
  target: '_blank',
  rel: 'noopener noreferrer',
});
const close = create('button', { type: 'button', textContent: 'Masquer' });
banner.append(message, details, close);

let shown;
let dismissed;
let timer;

const render = (state) => {
  shown = state && `${state.kind}:${state.sha}`;
  banner.hidden = !state || shown === dismissed;
  if (banner.hidden) return;
  banner.dataset.state = state.kind;
  const text = deployMessage(state);
  if (message.textContent !== text) message.textContent = text;
  details.hidden = state.kind !== 'failed';
  if (state.url) details.href = state.url;
  close.hidden = state.kind === 'pending';
};

const json = async (url) => {
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
};

const refresh = async (repository) => {
  clearTimeout(timer);
  let delay = delays.idle;
  if (!document.hidden) {
    try {
      const [{ workflow_runs: runs }, version] = await Promise.all([
        json(
          `https://api.github.com/repos/${repository}/actions/workflows/deploy.yml/runs?branch=main&per_page=1`,
        ),
        json('../version.json'),
      ]);
      const state = deployState(runs[0], version);
      render(state);
      if (state?.kind === 'pending') delay = delays.pending;
    } catch (error) {
      console.warn('Deployment status unavailable', error);
    }
  }
  timer = setTimeout(() => refresh(repository), delay);
};

close.addEventListener('click', () => {
  dismissed = shown;
  banner.hidden = true;
});

const start = async () => {
  const repository = repositoryOf(await (await fetch('config.yml')).text());
  if (!repository) return;
  document.body.append(banner);
  document.addEventListener('visibilitychange', () => refresh(repository));
  await refresh(repository);
};

void start();
