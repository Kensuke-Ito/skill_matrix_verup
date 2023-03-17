import { OnDestroy } from '@angular/core';
import { Subject } from "rxjs/Subject";

export abstract class UICore implements OnDestroy {

	protected componentDestroyed$: Subject<any> = new Subject();

	ngOnDestroy() {
		this.componentDestroyed$.next(true);
		this.componentDestroyed$.complete();
	}
}
