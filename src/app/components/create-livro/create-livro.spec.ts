import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateLivro } from './create-livro';

describe('CreateLivro', () => {
  let component: CreateLivro;
  let fixture: ComponentFixture<CreateLivro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateLivro],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateLivro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
