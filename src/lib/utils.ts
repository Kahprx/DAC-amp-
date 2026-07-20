import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function dbToGain(db: number): number {
  return Math.pow(10, db / 20);
}

export function gainToDb(gain: number): number {
  return 20 * Math.log10(gain);
}

export function frequencyToX(freq: number, width: number): number {
  const minFreq = 20;
  const maxFreq = 20000;
  const normalized = (Math.log2(freq) - Math.log2(minFreq)) / (Math.log2(maxFreq) - Math.log2(minFreq));
  return normalized * width;
}

export function xToFrequency(x: number, width: number): number {
  const minFreq = 20;
  const maxFreq = 20000;
  const normalized = x / width;
  return Math.pow(2, normalized * (Math.log2(maxFreq) - Math.log2(minFreq)) + Math.log2(minFreq));
}

export function formatFrequency(freq: number): string {
  if (freq >= 1000) return `${(freq / 1000).toFixed(1)}k`;
  return `${Math.round(freq)}`;
}

export function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: unknown[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as T;
}
