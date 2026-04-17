import type {
  ContactChannel,
  ContactModeContent,
  LeadFormFieldCopy,
} from '../types/content';

export const contactsPageContent = {
  eyebrow: 'Контакты',
  title: 'Получить пример отчёта или обсудить задачу',
  description:
    'Выберите удобный способ связи или оставьте заявку на пример отчёта, и мы вернёмся с релевантным ответом по вашей задаче.',
};

export const contactModes: Record<'sample_report' | 'discuss_task', ContactModeContent> = {
  sample_report: {
    type: 'sample_report',
    label: 'Пример отчёта',
    title: 'Получить пример отчёта',
    description:
      'Подойдёт тем, кто хочет быстро понять уровень подачи, глубину аналитики и формат результата до созвона.',
    submitLabel: 'Получить пример отчёта',
    helperText: 'Ответим с релевантным примером и предложим удобный формат первого шага.',
  },
  discuss_task: {
    type: 'discuss_task',
    label: 'Обсудить задачу',
    title: 'Описать задачу и получить обратную связь',
    description:
      'Подойдёт, если уже есть продукт, команда или гипотеза, но не хватает ясности, куда смотреть в первую очередь.',
    submitLabel: 'Обсудить задачу',
    helperText: 'Вернёмся с коротким комментарием по задаче и предложим следующий рабочий шаг.',
  },
};

export const leadFormFields: Record<'name' | 'company' | 'contact' | 'message', LeadFormFieldCopy> = {
  name: {
    label: 'Имя',
    placeholder: 'Как к вам обращаться',
  },
  company: {
    label: 'Компания',
    placeholder: 'Название компании или проекта',
  },
  contact: {
    label: 'Рабочий контакт',
    placeholder: 'Email или Telegram',
  },
  message: {
    label: 'Коротко о задаче',
    placeholder:
      'Например: хотим понять, как отстроиться от конкурентов и где теряем клиента на пути к покупке',
  },
};

export const contactChannels: ContactChannel[] = [
  {
    label: 'Email',
    value: 'hello@research-team.ru',
    href: 'mailto:hello@research-team.ru',
    description: 'Для запросов, брифов и отправки материалов.',
    tone: 'sky',
  },
  {
    label: 'Telegram',
    value: '@research_team',
    href: 'https://t.me/research_team',
    description: 'Для быстрого первого контакта и обсуждения задачи.',
    tone: 'violet',
  },
];

export const discussCardContent = {
  label: 'Обсудить задачу',
  title: 'Есть конкретная задача? Обсудим, где исследование действительно поможет бизнесу',
  description:
    'Подойдёт, если уже есть продукт, команда или гипотеза, но не хватает ясности: что важно для клиента, чем вы реально отличаетесь и куда смотреть в первую очередь.',
  primaryAction: 'Обсудить задачу',
  secondaryAction: 'Сначала посмотреть пример',
};
