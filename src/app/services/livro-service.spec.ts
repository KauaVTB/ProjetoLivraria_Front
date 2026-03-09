import { TestBed } from '@angular/core/testing';

import { LivroServiceTs } from './livro-service.ts';

describe('LivroServiceTs', () => {
  let service: LivroServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LivroServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
