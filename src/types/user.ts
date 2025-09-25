import { LanguageCode } from "@/types/i18n";

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  photoDataUrl?: string;
  language: LanguageCode;
}
