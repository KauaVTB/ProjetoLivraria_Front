import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteButton } from './cliente-button';

describe('ClienteButton', () => {
  let component: ClienteButton;
  let fixture: ComponentFixture<ClienteButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteButton],
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
