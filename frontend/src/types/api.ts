export type LeadType = 'sample_report' | 'discuss_task';

export type LeadPayload = {
  name: string;
  company: string;
  contact: string;
  message: string;
  type: LeadType;
};

export type LeadResponse = {
  success: boolean;
  message: string;
};
