/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { LoadingManageService } from './loading-manage.service';

describe('Service: LoadingManage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LoadingManageService]
    });
  });

  it('should ...', inject([LoadingManageService], (service: LoadingManageService) => {
    expect(service).toBeTruthy();
  }));
});
