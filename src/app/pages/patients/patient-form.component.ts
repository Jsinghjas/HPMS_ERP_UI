import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { getApiErrorMessage } from '../../core/api-error';
import { Gender, PatientRequest } from '../../core/patient.models';
import { PatientService } from '../../core/patient.service';

@Component({
  selector: 'app-patient-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.scss',
})
export class PatientFormComponent {
  private readonly patientService = inject(PatientService);
  private readonly router = inject(Router);
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly today = new Date().toISOString().slice(0, 10);
  readonly genders: { value: Gender; label: string }[] = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Transgender', label: 'Transgender' },
    { value: 'PreferNotToSay', label: 'Prefer not to say' },
  ];

  patient = {
    fullName: '',
    attendant: '',
    dateOfBirth: '',
    gender: 'Male' as Gender,
    mobileNo: '',
    address: '',
    remarks: '',
  };

  submit(): void {
    this.errorMessage.set('');
    if (!this.patient.fullName.trim() || !this.patient.dateOfBirth || !this.patient.mobileNo.trim()) {
      return;
    }
    this.saving.set(true);

    const request: PatientRequest = {
      ...this.patient,
      dateOfBirth: this.toIndianDate(this.patient.dateOfBirth),
      attendant: this.patient.attendant.trim() || null,
      address: this.patient.address.trim() || null,
      remarks: this.patient.remarks.trim() || null,
      fullName: this.patient.fullName.trim(),
      mobileNo: this.patient.mobileNo.trim(),
    };

    this.patientService.createPatient(request).subscribe({
      next: () => {
        void this.router.navigate(['/patients'], {
          queryParams: { created: 'true' },
        });
      },
      error: (error: unknown) => {
        this.errorMessage.set(getApiErrorMessage(error, 'Patient could not be saved. Please try again.'));
        this.saving.set(false);
      },
    });
  }

  private toIndianDate(isoDate: string): string {
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  }
}
