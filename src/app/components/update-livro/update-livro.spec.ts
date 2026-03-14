import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateLivro } from './update-livro';

describe('UpdateLivro', () => {
  let component: UpdateLivro;
  let fixture: ComponentFixture<UpdateLivro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateLivro],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateLivro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
