export const isIndexingDisabled = (): boolean => process.env['NOINDEX'] === 'true';

export const getDeployedCommit = (): string => process.env['GITHUB_SHA'] ?? 'local';
