import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the countdown and Neemasia’s message', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent?.trim().length).toBeGreaterThan(0);
    expect(compiled.querySelector('.timer')?.textContent).toContain('SECONDS');
    expect(compiled.querySelector('blockquote')?.textContent).toContain('To the whole world');
    expect(compiled.textContent).toContain('Neemasia');
  });
});
