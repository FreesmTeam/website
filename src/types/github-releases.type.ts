import type { GithubReleaseLinkType } from "./github-release-link.type.ts";

export type GithubReleasesType = {
  "Name"     : string;
  "Downloads": Record<GithubReleaseLinkType, string>;
};