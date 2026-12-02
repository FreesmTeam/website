import { RuntimeDownloadLink } from "../constants/downloads.ts";

export type GithubReleaseLinkType = typeof RuntimeDownloadLink[keyof typeof RuntimeDownloadLink];