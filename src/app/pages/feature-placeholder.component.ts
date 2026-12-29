import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

const featureTitles: Record<string, string> = {
  appointments: 'Patient appointments',
  receipts: 'Receipts',
  certificates: 'Medical certificates',
  billing: 'Billing & payments',
  reports: 'Reports',
  settings: 'Settings',
  profile: 'My profile',
};

@Component({
  selector: 'app-feature-placeholder',
  imports: [RouterLink],
  template: `
    <section class="placeholder">
      <div class="crumb">WORKSPACE <span>/</span> {{ title().toUpperCase() }}</div>
      <div class="illustration"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="34" height="32" rx="7"/><path d="M17 6v7m14-7v7M7 18h34M17 27h14m-14 6h9"/></svg></div>
      <h1>{{ title() }}</h1>
      <p>This section is ready to be connected to your hospital workflows.</p>
      <span class="coming-soon"><i></i> Module coming soon</span>
      <a routerLink="/dashboard">Back to dashboard <span>→</span></a>
    </section>
  `,
  styles: [`
    :host { display: grid; min-height: 68vh; place-items: center; }
    .placeholder { display: flex; max-width: 440px; flex-direction: column; align-items: center; text-align: center; }
    .crumb { color: #9aa7b4; font-size: var(--font-size-label); font-weight: 750; letter-spacing: 1.2px; }
    .crumb span { padding: 0 7px; color: #c0c8d0; }
    .illustration { display: grid; width: 76px; height: 76px; margin-top: 35px; place-items: center; border: 1px solid #e5efed; border-radius: 22px; background: #edf6f4; color: #358980; }
    .illustration svg { width: 37px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    h1 { margin: 21px 0 8px; color: #26394e; font-size: 29px; letter-spacing: -.6px; }
    p { margin: 0; color: #8897a4; font-size: var(--font-size-body); line-height: 1.6; }
    .coming-soon { display: inline-flex; align-items: center; gap: 7px; margin-top: 19px; padding: 7px 10px; border-radius: 14px; background: #f6f3e9; color: #9f8953; font-size: var(--font-size-label); }
    .coming-soon i { width: 5px; height: 5px; border-radius: 50%; background: #d4ae59; }
    a { margin-top: 24px; color: #37867f; font-size: var(--font-size-body); font-weight: 680; text-decoration: none; }
    a span { padding-left: 5px; }
  `],
})
export class FeaturePlaceholderComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly title = signal('Hospital module');

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const feature = params.get('feature') ?? '';
      this.title.set(featureTitles[feature] ?? 'Hospital module');
    });
  }
}
