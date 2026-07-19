const assetPrefix = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? "";

export function assetPath(path: string) {
  return `${assetPrefix}${path}`;
}
