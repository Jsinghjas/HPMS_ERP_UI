export type Gender = 'Male' | 'Female' | 'Transgender' | 'PreferNotToSay';

export interface PatientRequest {
  fullName: string;
  attendant: string | null;
  dateOfBirth: string;
  gender: Gender;
  address: string | null;
  mobileNo: string;
  remarks: string | null;
}

export interface Patient extends PatientRequest {
  id: number;
  createdAt: string;
}
