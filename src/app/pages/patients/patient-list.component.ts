import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { getApiErrorMessage } from '../../core/api-error';
import { Gender, Patient } from '../../core/patient.models';
import { PatientService } from '../../core/patient.service';

type SortKey = keyof Patient;

@Component({
  selector: 'app-patient-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.scss',
})
export class PatientListComponent implements OnInit {
  private readonly patientService = inject(PatientService);
  private readonly route = inject(ActivatedRoute);

  readonly patients = signal<Patient[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly advancedFiltersOpen = signal(false);
  readonly genders: Gender[] = ['Male', 'Female', 'Transgender', 'PreferNotToSay'];

  searchTerm = '';
  nameFilter = '';
  mobileFilter = '';
  genderFilter: Gender | '' = '';
  createdFrom = '';
  createdTo = '';
  pageIndex = 0;
  pageSize = 10;
  sortKey: SortKey = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';

  get filteredPatients(): Patient[] {
    const search = this.searchTerm.trim().toLowerCase();
    return this.patients()
      .filter((patient) => {
        const searchable = `${patient.id} ${patient.fullName} ${patient.mobileNo} ${patient.attendant ?? ''}`.toLowerCase();
        const createdDate = this.createdDate(patient.createdAt);
        return (
          (!search || searchable.includes(search)) &&
          (!this.nameFilter || patient.fullName.toLowerCase().includes(this.nameFilter.trim().toLowerCase())) &&
          (!this.mobileFilter || patient.mobileNo.includes(this.mobileFilter.trim())) &&
          (!this.genderFilter || patient.gender === this.genderFilter) &&
          (!this.createdFrom || createdDate >= this.createdFrom) &&
          (!this.createdTo || createdDate <= this.createdTo)
        );
      })
      .sort((left, right) => this.compare(left[this.sortKey], right[this.sortKey]) * (this.sortDirection === 'asc' ? 1 : -1));
  }

  get pageCount(): number {
    return Math.max(1, Math.ceil(this.filteredPatients.length / this.pageSize));
  }

  get pagePatients(): Patient[] {
    const lastPage = Math.max(0, this.pageCount - 1);
    if (this.pageIndex > lastPage) {
      this.pageIndex = lastPage;
    }
    return this.filteredPatients.slice(this.pageIndex * this.pageSize, (this.pageIndex + 1) * this.pageSize);
  }

  get firstResult(): number {
    return this.filteredPatients.length === 0 ? 0 : this.pageIndex * this.pageSize + 1;
  }

  get lastResult(): number {
    return Math.min((this.pageIndex + 1) * this.pageSize, this.filteredPatients.length);
  }

  ngOnInit(): void {
    if (this.route.snapshot.queryParamMap.get('created') === 'true') {
      this.successMessage.set('Patient registered successfully.');
    }
    this.patientService.getPatients().subscribe({
      next: (patients) => {
        this.patients.set(patients);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.errorMessage.set(getApiErrorMessage(error, 'Patient records could not be loaded.'));
        this.loading.set(false);
      },
    });
  }

  sortBy(key: SortKey): void {
    if (this.sortKey === key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortDirection = 'asc';
    }
  }

  changePageSize(size: number): void {
    this.pageSize = size;
    this.pageIndex = 0;
  }

  toggleAdvancedFilters(): void {
    this.advancedFiltersOpen.update((open) => !open);
  }

  formatDate(date: string): string {
    const parsed = this.parseDate(date);
    return parsed
      ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(parsed)
      : date;
  }

  genderLabel(gender: Gender): string {
    return gender === 'PreferNotToSay' ? 'Prefer not to say' : gender;
  }

  private compare(left: unknown, right: unknown): number {
    if (left === right) {
      return 0;
    }
    if (typeof left === 'number' && typeof right === 'number') {
      return left - right;
    }
    if (this.sortKey === 'createdAt') {
      return new Date(String(left)).getTime() - new Date(String(right)).getTime();
    }
    if (this.sortKey === 'dateOfBirth') {
      return (this.parseDate(String(left))?.getTime() ?? 0) - (this.parseDate(String(right))?.getTime() ?? 0);
    }
    return String(left ?? '').localeCompare(String(right ?? ''), undefined, { sensitivity: 'base' });
  }

  private createdDate(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
  }

  private parseDate(value: string): Date | null {
    const indianDate = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    const date = indianDate
      ? new Date(Number(indianDate[3]), Number(indianDate[2]) - 1, Number(indianDate[1]))
      : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
}
