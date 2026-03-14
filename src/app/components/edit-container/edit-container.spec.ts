import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditContainer } from './edit-container';

describe('EditContainer', () => {
  let component: EditContainer;
  let fixture: ComponentFixture<EditContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(EditContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
