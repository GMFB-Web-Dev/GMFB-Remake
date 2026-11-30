import NextImage, { type ImageProps } from "next/image";
import { imageAssets } from "../lib/image-assets";

// Keep Next.js responsive sizing and lazy loading, with smaller source files and
// a tiny preview so photographs do not appear as empty boxes while loading.
export default function SiteImage({ src, placeholder, blurDataURL, ...props }: ImageProps) {
  const asset = typeof src === "string" ? imageAssets[src] : undefined;
  const preview = blurDataURL ?? asset?.blurDataURL;
  return <NextImage {...props} src={asset?.src ?? src} placeholder={placeholder ?? (preview ? "blur" : "empty")} blurDataURL={preview} />;
}
