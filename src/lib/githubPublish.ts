import type { ClubDataBundle } from "@/types/domain";

const DEFAULT_REPO = "oorja-club/oorja-club-website";
const TARGET_PATH = "public/data/club-data.json";

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Publishes updated club data JSON directly to GitHub repository (`main` branch),
 * triggering GitHub Actions to rebuild and deploy GitHub Pages automatically.
 */
export async function publishBundleToGitHub({
  token,
  bundle,
  repo = DEFAULT_REPO,
  branch = "main",
  commitMessage = "chore(cms): update club content via Admin Panel",
}: {
  token: string;
  bundle: ClubDataBundle;
  repo?: string;
  branch?: string;
  commitMessage?: string;
}): Promise<{ commitSha?: string; htmlUrl?: string }> {
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${TARGET_PATH}`;
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token.trim()}`,
    "Content-Type": "application/json",
  };

  let existingSha: string | undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    cache: "no-store",
  });
  if (getRes.ok) {
    const meta = (await getRes.json()) as { sha?: string };
    existingSha = meta.sha;
  } else if (getRes.status !== 404) {
    const err = await getRes.json().catch(() => ({}));
    throw new Error(err?.message || `GitHub lookup failed (${getRes.status})`);
  }

  const content = utf8ToBase64(JSON.stringify(bundle, null, 2) + "\n");
  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content,
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    throw new Error(err?.message || `GitHub publish failed (${putRes.status})`);
  }

  const result = (await putRes.json()) as {
    commit?: { sha?: string; html_url?: string };
  };
  return {
    commitSha: result.commit?.sha,
    htmlUrl: result.commit?.html_url,
  };
}
