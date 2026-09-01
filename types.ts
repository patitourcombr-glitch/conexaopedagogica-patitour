
export interface Speaker {
  name: string;
  date: string;
  topic: string;
  description: string;
  imageUrl: string;
  instagram?: string;
}

export type UserProfile = 'educador' | 'pai_mae';

export interface RegistrationData {
  name: string;
  phone: string;
  email: string;
  profile: UserProfile;
  schoolLocation: string;
}