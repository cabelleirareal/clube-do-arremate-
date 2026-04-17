import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function getScoreColor(score: number) {
  if (score < 40) return 'text-red-600';
  if (score < 60) return 'text-yellow-600';
  if (score < 80) return 'text-green-600';
  return 'text-green-700 font-bold';
}

export function getScoreLabel(score: number) {
  if (score < 40) return 'Alto Risco';
  if (score < 60) return 'Atenção';
  if (score < 80) return 'Viável';
  return 'Alto Potencial';
}
