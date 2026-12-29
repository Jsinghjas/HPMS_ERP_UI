import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { getApiErrorMessage } from '../../core/api-error';
import { Patient } from '../../core/patient.models';
import { PatientService } from '../../core/patient.service';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly patientsApi = inject(PatientService);
  private readonly auth = inject(AuthService);

  readonly username = this.auth.getUser()?.username ?? 'there';
  readonly patients = signal<Patient[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly today = new Date();

  get newPatientsToday(): number {
    const today = this.today.toDateString();
    return this.patients().filter((patient) => new Date(patient.createdAt).toDateString() === today).length;
  }

  get recentPatients(): Patient[] {
    return [...this.patients()]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }

  ngOnInit(): void {
    this.patientsApi.getPatients().subscribe({
      next: (patients) => {
        this.patients.set(patients);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.errorMessage.set(getApiErrorMessage(error, 'Patient summary could not be loaded.'));
        this.loading.set(false);
      },
    });
  }

  formatDate(date: string): string {
    const value = new Date(date);
    return Number.isNaN(value.getTime())
      ? date
      : new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(value);
  }
}
