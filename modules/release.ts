import { addTemplate, defineNuxtModule } from "nuxt/kit";
import type { GithubReleaseLinkType } from "~/types/github-release-link.type.ts";
import type { GithubReleasesType } from "~/types/github-releases.type.ts";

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

type RepositoryData = {
  "name"    : string | null;
  "tag_name": string;
  "assets"  : Array<{ "name": string; "browser_download_url": string }>;
};

async function getRepository(): Promise<RepositoryData> {
  const headers = new Headers({
    "Accept"    : "application/vnd.github+json",
    "User-Agent": "FreesmTeam-Website-Pre-Render",
  });

  if (process.env.GITHUB_TOKEN) {
    headers.set("Authorization", `Bearer ${process.env.GITHUB_TOKEN}`);
  } else {
    // eslint-disable-next-line no-console
    console.warn("No GitHub token provided");
  }

  const response: Response = await fetch("https://api.github.com/repos/FreesmTeam/FreesmLauncher/releases/latest", { headers });
  const repository: unknown = await response.json();
  const shallowlyValid: boolean = (
    typeof repository === "object" &&
    repository !== null &&
    // 'name' may be 'null'
    ("name" in repository) &&
    // In which case we fall back to 'tag_name'
    ("tag_name" in repository) &&
    typeof repository?.tag_name === "string" &&
    ("assets" in repository) &&
    Array.isArray(repository.assets)
  );

  if (!shallowlyValid) {
    throw new Error("The returned data from GitHub seems to be invalid");
  }

  return repository as RepositoryData;
}

async function latestRelease(): Promise<GithubReleasesType | undefined> {
  const release = await getRepository();
  const name = release.name || release.tag_name;
  const downloads = {} as GithubReleasesType["Downloads"];

  for (const key of Object.keys(assets) as Array<GithubReleaseLinkType>) {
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
    // Typechecks also go into this branch
    if (nuxt.options._prepare) return;

    const release = await latestRelease();

    addTemplate({
      "filename"   : "launcher-release.json",
      "getContents": () => JSON.stringify(release),
      "write"      : true,
    });
  },
});
