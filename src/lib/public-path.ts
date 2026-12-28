// Next.js prefixes its own bundles, but files in public/ need the same prefix.
export function publicPath(path: `/${string}`) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}
