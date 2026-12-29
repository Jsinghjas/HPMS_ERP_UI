import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Patient } from '../../core/patient.models';
import { PatientListComponent } from './patient-list.component';

describe('PatientListComponent', () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('keeps advanced filters hidden until the toggle is selected', () => {
    const fixture = TestBed.createComponent(PatientListComponent);
    fixture.detectChanges();
    httpTesting.expectOne((request) => request.url.endsWith('/Patient')).flush([]);
    fixture.detectChanges();

    const toggle = fixture.nativeElement.querySelector('.advanced-filter-toggle') as HTMLButtonElement;
    const panel = fixture.nativeElement.querySelector('.advanced-filter-panel') as HTMLDivElement;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.title).toBe('Advanced filter');
    expect(toggle.textContent?.trim()).toBe('');
    expect(panel.hidden).toBe(true);

    toggle.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
    expect(fixture.nativeElement.querySelectorAll('.advanced-filters input, .advanced-filters select').length).toBe(5);
  });

  it('updates the record count for search and advanced filters', async () => {
    const fixture = TestBed.createComponent(PatientListComponent);
    fixture.detectChanges();
    const patients: Patient[] = [
      {
        id: 1,
        fullName: 'Alice Smith',
        attendant: null,
        dateOfBirth: '01/01/1990',
        gender: 'Female',
        address: null,
        mobileNo: '1111111111',
        remarks: null,
        createdAt: '2026-12-29T10:00:00Z',
      },
      {
        id: 2,
        fullName: 'Bob Jones',
        attendant: null,
        dateOfBirth: '02/02/1988',
        gender: 'Male',
        address: null,
        mobileNo: '2222222222',
        remarks: null,
        createdAt: '2026-12-29T11:00:00Z',
      },
    ];
    httpTesting.expectOne((request) => request.url.endsWith('/Patient')).flush(patients);
    await fixture.whenStable();
    fixture.detectChanges();

    const count = fixture.nativeElement.querySelector('.record-count') as HTMLElement;
    const search = fixture.nativeElement.querySelector('.search-field input') as HTMLInputElement;
    search.value = 'Alice';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(count.textContent?.trim()).toBe('1 records');

    search.value = '';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.nativeElement.querySelector('.advanced-filter-toggle').click();
    await fixture.whenStable();
    fixture.detectChanges();

    const nameFilter = fixture.nativeElement.querySelector('[aria-label="Patient name"]') as HTMLInputElement;
    nameFilter.value = 'Bob';
    nameFilter.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(count.textContent?.trim()).toBe('1 records');
  });
});
