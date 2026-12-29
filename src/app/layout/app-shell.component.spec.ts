import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppShellComponent } from './app-shell.component';

describe('AppShellComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();
  });

  it('opens the account menu and closes it when clicking outside', () => {
    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.profile-trigger') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.profile-dropdown')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.logout-button')).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="menuitem"]')?.textContent).toContain('My Profile');
    expect(fixture.nativeElement.querySelector('.logout-item')?.textContent).toContain('Logout');

    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.profile-dropdown')).toBeNull();
  });

  it('collapses and restores the desktop sidebar', () => {
    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const layout = fixture.nativeElement.querySelector('.app-layout') as HTMLElement;
    const toggle = fixture.nativeElement.querySelector('.sidebar-toggle') as HTMLButtonElement;

    toggle.click();
    fixture.detectChanges();
    expect(layout.classList).toContain('sidebar-collapsed');
    expect(toggle.getAttribute('aria-label')).toBe('Show navigation menu');

    toggle.click();
    fixture.detectChanges();
    expect(layout.classList).not.toContain('sidebar-collapsed');
    expect(toggle.getAttribute('aria-label')).toBe('Hide navigation menu');
  });
});
