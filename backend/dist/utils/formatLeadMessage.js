export function formatLeadMessage(payload) {
    return [
        `Новая заявка: ${payload.type}`,
        `Имя: ${payload.name}`,
        `Компания: ${payload.company}`,
        `Контакт: ${payload.contact}`,
        `Сообщение: ${payload.message}`,
    ].join('\n');
}
