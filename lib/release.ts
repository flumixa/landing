import { SITE } from "./seo";

export const BETA_TAG = "v0.3.0-beta.4";
export const BETA_RELEASE_URL = `${SITE.repo}/releases/tag/${BETA_TAG}`;

export const BETA_ASSETS = {
  apple: "FlumixaMediaServer-macos-native-arm64.tar.gz",
  windows: "FlumixaMediaServer-windows-native-amd64.zip",
  linux: "FlumixaMediaServer-linux-native-amd64.tar.gz",
} as const;

export function betaDownloadUrl(platform: keyof typeof BETA_ASSETS) {
  return `${SITE.repo}/releases/download/${BETA_TAG}/${BETA_ASSETS[platform]}`;
}
