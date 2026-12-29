import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './environment';
import { Patient, PatientRequest } from './patient.models';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/Patient`;

  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.endpoint);
  }

  createPatient(patient: PatientRequest): Observable<void> {
    return this.http.post<void>(this.endpoint, patient);
  }
}
