import type { LeadType } from './api';

export type PageKey = 'home' | 'services' | 'cases' | 'process' | 'faq' | 'contacts';

export type IconName =
  | 'barChart3'
  | 'briefcase'
  | 'compass'
  | 'house'
  | 'layers3'
  | 'layoutGrid'
  | 'lineChart'
  | 'mail'
  | 'search'
  | 'target'
  | 'users';

export type NavItem = {
  key: PageKey;
  label: string;
};

export type HeroMetric = {
  label: string;
  value: string;
};

export type HeroSignal = {
  name: string;
  value: number;
};

export type PainPoint = {
  title: string;
  text: string;
  icon: IconName;
};

export type ServiceItem = {
  title: string;
  text: string;
  points: string[];
  icon: IconName;
};

export type CaseItem = {
  title: string;
  preview: string;
  solution: string;
  result: string;
};

export type ProcessStep = {
  title: string;
  text: string;
};

export type FAQItem = {
  q: string;
  a: string;
};

export type HomeHighlightItem = {
  title: string;
  text: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
  description: string;
  tone: 'sky' | 'violet';
};

export type ContactModeContent = {
  type: LeadType;
  label: string;
  title: string;
  description: string;
  submitLabel: string;
  helperText: string;
};

export type LeadFormFieldCopy = {
  label: string;
  placeholder: string;
};
