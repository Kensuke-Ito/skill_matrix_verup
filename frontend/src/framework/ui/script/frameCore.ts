/******************
Author: Satoshi Ito
******************/

import { Output } from '@angular/core';
import { Subject } from 'rxjs';
import { UICore } from '../script/UICore';

export abstract class FrameCore extends UICore{

	@Output() onShownSubject = new Subject();

	constructor(
	) {
		super();
	}

	ngAfterViewInit() {
		this.onShownSubject.next();
	}

	public ngOnDestroy() {
		this.onShownSubject.complete();
		super.ngOnDestroy();
	}
}
