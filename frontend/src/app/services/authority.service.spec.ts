/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AuthorityService } from './authority.service';

describe('Service: Authority', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthorityService]
    });
  });

  it('should ...', inject([AuthorityService], (service: AuthorityService) => {
    expect(service).toBeTruthy();
  }));
});
