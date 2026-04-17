import type { LeadPayload, LeadResponse } from '../types/api';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  const response = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const contentType = response.headers.get('content-type') ?? '';

    if (contentType.includes('application/json')) {
      const data = (await response.json()) as Partial<LeadResponse>;
      throw new Error(data.message || 'Ошибка отправки заявки');
    }

    const text = await response.text();
    throw new Error(text || 'Ошибка отправки заявки');
  }

  return response.json() as Promise<LeadResponse>;
}
