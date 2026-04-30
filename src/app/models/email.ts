export type EmailCategory = 'Work' | 'Promotions' | 'Personal';
export type EmailPriority = 'High' | 'Medium' | 'Low';

export interface Email {
  id: number;
  sender: string;
  senderEmail: string;
  subject: string;
  category: EmailCategory;
  priority: EmailPriority;
  date: string;
  body: string;
  read: boolean;
}