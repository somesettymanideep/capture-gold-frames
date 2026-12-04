import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HOSTED_ASSET_ORIGIN = "https://capture-gold-frames.lovable.app";

export function hostedAssetUrl(path: string) {
  return new URL(path, HOSTED_ASSET_ORIGIN).href;
}
