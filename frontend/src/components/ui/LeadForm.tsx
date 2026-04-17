import { useState, useTransition, type ChangeEvent, type FormEvent } from 'react';
import { contactModes, leadFormFields } from '../../content/contacts';
import { submitLead } from '../../lib/api';
import { cn } from '../../lib/cn';
import type { LeadPayload, LeadType } from '../../types/api';
import { CTAButton } from './CTAButton';
import { ModalField } from './ModalField';

type LeadFormValues = Omit<LeadPayload, 'type'>;

type LeadFormProps = {
  type: LeadType;
  helperText: string;
  submitLabel: string;
  variant?: 'modal' | 'inline';
  onSubmitted?: () => void;
};

const initialValues: LeadFormValues = {
  name: '',
  company: '',
  contact: '',
  message: '',
};

const emptyErrors = {
  name: '',
  company: '',
  contact: '',
  message: '',
};

function validate(values: LeadFormValues) {
  return {
    name: values.name.trim().length >= 2 ? '' : 'Укажите имя',
    company: values.company.trim().length >= 2 ? '' : 'Укажите компанию',
    contact: values.contact.trim().length >= 3 ? '' : 'Укажите контакт',
    message: values.message.trim().length >= 5 ? '' : 'Добавьте описание задачи',
  };
}

export function LeadForm({
  type,
  helperText,
  submitLabel,
  variant = 'inline',
  onSubmitted,
}: LeadFormProps) {
  const [values, setValues] = useState<LeadFormValues>(initialValues);
  const [errors, setErrors] = useState(emptyErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [, startTransition] = useTransition();

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: '',
    }));

    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    const hasErrors = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasErrors) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitLead({
        ...values,
        type,
      });

      startTransition(() => {
        setValues(initialValues);
        setErrors(emptyErrors);
        setStatus('success');
        setFeedback(response.message);
      });

      onSubmitted?.();
    } catch (error) {
      setStatus('error');
      setFeedback(error instanceof Error ? error.message : 'Не удалось отправить заявку');
    } finally {
      setIsSubmitting(false);
    }
  };

  const modeLabel = contactModes[type].label;
  const isModal = variant === 'modal';

  return (
    <form onSubmit={handleSubmit}>
      <div className={cn(isModal ? 'mt-7 grid gap-4 sm:grid-cols-2' : 'mt-8 space-y-4')}>
        <ModalField
          label={leadFormFields.name.label}
          name="name"
          value={values.name}
          placeholder={leadFormFields.name.placeholder}
          onChange={handleChange}
          error={errors.name}
        />
        <ModalField
          label={leadFormFields.company.label}
          name="company"
          value={values.company}
          placeholder={leadFormFields.company.placeholder}
          onChange={handleChange}
          error={errors.company}
        />
        <div className={cn(isModal && 'sm:col-span-2')}>
          <ModalField
            label={leadFormFields.contact.label}
            name="contact"
            value={values.contact}
            placeholder={leadFormFields.contact.placeholder}
            onChange={handleChange}
            error={errors.contact}
          />
        </div>
        <div className={cn(isModal && 'sm:col-span-2')}>
          <ModalField
            label={leadFormFields.message.label}
            name="message"
            value={values.message}
            placeholder={leadFormFields.message.placeholder}
            onChange={handleChange}
            textarea
            error={errors.message}
          />
        </div>
      </div>

      <div className={cn('mt-6 flex flex-col gap-3', isModal && 'sm:flex-row sm:items-center sm:justify-between')}>
        <CTAButton
          type="submit"
          primary
          className={cn(
            isModal ? '' : 'w-full sm:w-auto',
            isSubmitting && 'cursor-wait opacity-80',
          )}
          disabled={isSubmitting}
        >
          {isSubmitting ? `Отправляем ${modeLabel.toLowerCase()}` : submitLabel}
        </CTAButton>
        <div
          className={cn(
            'text-xs leading-6',
            status === 'success' && 'text-emerald-600',
            status === 'error' && 'text-rose-500',
            status === 'idle' && 'text-slate-500',
            isModal && 'max-w-sm',
          )}
        >
          {feedback || helperText}
        </div>
      </div>
    </form>
  );
}
