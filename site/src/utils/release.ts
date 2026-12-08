import { readFileSync, statSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

export interface ReleaseInfo {
  version: string;
  zipSizeKb: number;
  zipBytes: number;
  downloadHref: string;
  repoUrl: string;
  releasesUrl: string;
  githubProfileUrl: string;
  licenseUrl: string;
  howItWorksUrl: string;
  extensionCodeUrl: string;
  issuesUrl: string;
}

export function getReleaseInfo(): ReleaseInfo {
  const siteDir = process.cwd();
  const manifestPath = resolve(siteDir, '../extension/manifest.json');
  const zipPath = resolve(siteDir, 'public/download/figurinha-com-som.zip');

  let version = '1.0.0';
  if (existsSync(manifestPath)) {
    try {
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
      if (manifest.version) version = String(manifest.version);
    } catch {
      // Fallback to default version
    }
  }

  let zipBytes = 37888;
  if (existsSync(zipPath)) {
    zipBytes = statSync(zipPath).size;
  }
  const zipSizeKb = Math.max(1, Math.round(zipBytes / 1024));

  const repoUrl = 'https://github.com/Gabriel-FonCK/figurinhacomsom';

  return {
    version,
    zipSizeKb,
    zipBytes,
    downloadHref: '/download/figurinha-com-som.zip',
    repoUrl,
    releasesUrl: `${repoUrl}/releases/latest`,
    githubProfileUrl: 'https://github.com/Gabriel-FonCK',
    licenseUrl: `${repoUrl}/blob/main/LICENSE`,
    howItWorksUrl: `${repoUrl}/blob/main/docs/como-funciona.md`,
    extensionCodeUrl: `${repoUrl}/tree/main/extension`,
    issuesUrl: `${repoUrl}/issues`,
  };
}
