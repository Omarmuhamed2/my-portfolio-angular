import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { ServicesComponent } from './services.component';

describe('ServicesComponent', () => {
  let component: ServicesComponent;
  let fixture: ComponentFixture<ServicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ServicesComponent]
    });

    fixture =
      TestBed.createComponent(ServicesComponent);

    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a card for every service', () => {
    const cards =
      (fixture.nativeElement as HTMLElement)
        .querySelectorAll('.service-card');

    expect(cards.length)
      .toBe(component.services.length);
  });

  it('numbers the services from 01', () => {
    expect(component.serviceNumber(0)).toBe('01');
    expect(component.serviceNumber(9)).toBe('10');
  });
});
