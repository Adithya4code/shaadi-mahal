// lib/utils.ts

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn() — merge Tailwind classes safely (clsx + tailwind-merge).
 * Use everywhere instead of string concatenation for classNames.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format a date string to a readable Indian format.
 * e.g. "2025-03-15" → "15 March 2025"
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Build an optimised Unsplash URL.
 * Appends ?auto=format&fit=crop&w=<width>&q=85
 */
export function unsplashUrl(photoId: string, width = 1200): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Generate a WhatsApp URL from a phone number and optional message.
 */
export function whatsAppUrl(number: string, message?: string): string {
  const encoded = message ? encodeURIComponent(message) : ''
  return `https://wa.me/${number}${encoded ? `?text=${encoded}` : ''}`
}
