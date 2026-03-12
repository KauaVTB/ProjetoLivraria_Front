import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivroButton } from './livro-button';

describe('LivroButton', () => {
  let component: LivroButton;
  let fixture: ComponentFixture<LivroButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivroButton],
    }).compileComponents();

    fixture = TestBed.createComponent(LivroButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
