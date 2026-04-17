import type { LeadPayload } from '../types/leads.js';

export function formatLeadMessage(payload: LeadPayload): string {
  return [
    `Новая заявка: ${payload.type}`,
    `Имя: ${payload.name}`,
    `Компания: ${payload.company}`,
    `Контакт: ${payload.contact}`,
    `Сообщение: ${payload.message}`,
  ].join('\n');
}
