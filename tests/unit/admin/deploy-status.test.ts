import { describe, expect, it } from 'vitest';
import { deployMessage, deployState, repositoryOf } from '../../../public/admin/deploy-status.js';

const run = {
  head_sha: 'abc',
  status: 'completed',
  conclusion: 'success',
  html_url: 'https://github.com/o/r/actions/runs/1',
};
const version = { commit: 'abc', date: '2026-12-14T09:30:00Z' };

describe('deployment status', () => {
  it('is pending while the workflow runs', () => {
    expect(deployState({ ...run, status: 'in_progress' }, version)?.kind).toBe('pending');
  });

  it('is pending until the published version matches the commit', () => {
    expect(deployState(run, { ...version, commit: 'old' })?.kind).toBe('pending');
  });

  it('is online with the publication time', () => {
    const state = deployState(run, version);
    expect(state?.kind).toBe('online');
    expect(deployMessage(state!)).toMatch(/En ligne depuis \d{2}:\d{2}/);
  });

  it('reports a failure with a link to its details', () => {
    const state = deployState({ ...run, conclusion: 'failure' }, version);
    expect(state).toMatchObject({ kind: 'failed', url: run.html_url });
  });

  it('shows nothing before the first deployment', () => {
    expect(deployState(undefined, version)).toBeUndefined();
  });

  it('reads the repository from the administration configuration', () => {
    expect(repositoryOf('backend: { name: github, repo: org/website, branch: main }')).toBe(
      'org/website',
    );
  });
});
