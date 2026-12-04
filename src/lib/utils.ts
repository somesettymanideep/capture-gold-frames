import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HOSTED_ASSET_ORIGIN = "https://capture-gold-frames.lovable.app";

export function hostedAssetUrl(path: string) {
  if (!path.startsWith("/__l5e/")) return path;
  return new URL(path, HOSTED_ASSET_ORIGIN).href;
}
