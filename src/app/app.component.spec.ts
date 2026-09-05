import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent]
    }).compileComponents();
  });

  it('creates the app shell', () => {
    const fixture =
      TestBed.createComponent(AppComponent);

    expect(fixture.componentInstance)
      .toBeTruthy();
  });

  it('renders the navbar and the hero eagerly', () => {
    const fixture =
      TestBed.createComponent(AppComponent);

    fixture.detectChanges();

    const host =
      fixture.nativeElement as HTMLElement;

    expect(host.querySelector('app-navbar'))
      .toBeTruthy();

    expect(host.querySelector('app-hero'))
      .toBeTruthy();
  });

  it('exposes a skip link to the main content', () => {
    const fixture =
      TestBed.createComponent(AppComponent);

    fixture.detectChanges();

    const host =
      fixture.nativeElement as HTMLElement;

    const skipLink =
      host.querySelector<HTMLAnchorElement>(
        'a.skip-link'
      );

    expect(skipLink?.getAttribute('href'))
      .toBe('#main-content');

    expect(host.querySelector('#main-content'))
      .toBeTruthy();
  });
});
