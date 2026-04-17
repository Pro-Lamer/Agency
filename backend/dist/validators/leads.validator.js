import { z } from 'zod';
export const leadSchema = z.object({
    name: z.string().min(2, 'Укажите имя'),
    company: z.string().min(2, 'Укажите компанию'),
    contact: z.string().min(3, 'Укажите контакт'),
    message: z.string().min(5, 'Добавьте описание задачи'),
    type: z.enum(['sample_report', 'discuss_task']),
});
