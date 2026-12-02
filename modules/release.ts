// Made by GPT-6.2-Sol. Sorry, I was too lazy
import { addTemplate, defineNuxtModule } from "nuxt/kit";
import type { GithubReleaseLinkType } from "~/types/github-release-link.type.ts";
import type { GithubReleasesType } from "~/types/github-releases.type.ts";

const releasePage = "https://github.com/FreesmTeam/FreesmLauncher/releases/latest";
const assets = {
  "runtime-app-image"        : /-linux-x86_64\.appimage$/i,
  "runtime-qt6-linux"        : /-linux-qt6-portable-.*\.tar\.gz$/i,
  "runtime-macos"            : /-macos-.*\.zip$/i,
  "runtime-setup-msvc-x86"   : /-windows-msvc-setup-.*\.exe$/i,
  "runtime-setup-mingw"      : /-windows-mingw-w64-setup-.*\.exe$/i,
  "runtime-setup-msvc-arm"   : /-windows-msvc-arm64-setup-.*\.exe$/i,
  "runtime-portable-msvc-x86": /-windows-msvc-portable-.*\.zip$/i,
  "runtime-portable-mingw"   : /-windows-mingw-w64-portable-.*\.zip$/i,
  "runtime-portable-msvc-arm": /-windows-msvc-arm64-portable-.*\.zip$/i,
} satisfies Record<GithubReleaseLinkType, RegExp>;

function fetchLatestRelease(token?: string): Promise<Response> {
  const headers = new Headers({ "Accept": "application/vnd.github+json" });

  if (token) headers.set("Authorization", `Bearer ${token}`);

  return fetch("https://api.github.com/repos/FreesmTeam/FreesmLauncher/releases/latest", {
    headers,
    "signal": AbortSignal.timeout(20_000),
  });
}

async function latestRelease(): Promise<GithubReleasesType | undefined> {
  const token = process.env.GITHUB_TOKEN;
  let response = await fetchLatestRelease(token);
  const rateLimited = response.headers.has("retry-after")
    || response.headers.get("x-ratelimit-remaining") === "0";

  // The launcher release is public and the workflow token is scoped to the website repository.
  if (token && [401, 403, 404].includes(response.status) && !rateLimited) {
    response = await fetchLatestRelease();
  }

  if (!response.ok) {
    const message = `GitHub returned HTTP ${response.status} for the latest release`;

    if (response.status !== 403 && response.status !== 429) throw new Error(message);

    // eslint-disable-next-line no-console
    console.warn(`${message}. Using the GitHub releases page for download links.`);

    return undefined;
  }

  const release = await response.json() as {
    "name"    : string | null;
    "tag_name": string;
    "assets"  : Array<{ "name": string; "browser_download_url": string }>;
  };
  const name = release.name || release.tag_name;

  if (!name || !Array.isArray(release.assets)) throw new Error("Missing GitHub release metadata");
  const downloads = {} as GithubReleasesType["Downloads"];

  for (const key of Object.keys(assets) as GithubReleaseLinkType[]) {
    const artifact = release.assets.find(asset => assets[key].test(asset.name));

    if (!artifact?.browser_download_url) {
      throw new Error(`Release ${name} is missing the asset for ${key}`);
    }

    downloads[key] = artifact.browser_download_url;
  }

  return { "Name": name, "Downloads": downloads };
}

export default defineNuxtModule({
  async setup(_, nuxt) {
    // Prepare/typecheck can generate the module without contacting GitHub.
    let release: GithubReleasesType = {
      "Name"     : "Freesm Launcher",
      "Downloads": Object.fromEntries(
        Object.keys(assets).map(key => [key, releasePage]),
      ) as GithubReleasesType["Downloads"],
    };

    if (!nuxt.options._prepare) {
      try {
        release = await latestRelease() ?? release;
      } catch (error) {
        if (!nuxt.options.dev) throw error;
        // eslint-disable-next-line no-console
        console.warn("Using the GitHub releases page for local development.", error);
      }
    }
    addTemplate({
      "filename"   : "launcher-release.json",
      "getContents": () => JSON.stringify(release),
      "write"      : true,
    });
  },
});
