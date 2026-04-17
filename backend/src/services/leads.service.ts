import type { LeadPayload } from '../types/leads.js';
import { formatLeadMessage } from '../utils/formatLeadMessage.js';
import { sendTelegramMessage } from './telegram.service.js';
import { sendEmailMessage } from './email.service.js';

export async function processLead(payload: LeadPayload) {
  const text = formatLeadMessage(payload);

  await Promise.all([
    sendTelegramMessage(text),
    sendEmailMessage(`Новая заявка: ${payload.type}`, text),
  ]);

  return {
    success: true,
    message: 'Заявка отправлена',
  };
}
