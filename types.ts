
export interface UserData {
  fullName: string;
  cnic: string;
  email: string;
  phone: string;
  address: string;
  program: string;
}

export interface DigitalIdData extends UserData {
  idNumber: string;
  issueDate: string;
  qrCodeValue: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export enum MessageSender {
  USER = 'user',
  BOT = 'bot',
}

export interface ChatMessage {
  sender: MessageSender;
  text: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
