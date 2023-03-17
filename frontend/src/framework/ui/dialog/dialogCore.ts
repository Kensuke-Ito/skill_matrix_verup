/******************
Author: Satoshi Ito
******************/

import { Component, ViewChild, OnDestroy, AfterViewInit } from '@angular/core';
import { Subject } from "rxjs/Subject";
import { takeUntil } from 'rxjs/operators';

import { DialogComponent } from './dialog.component';
import { UICore } from '../script/UICore';

export abstract class DialogCore extends UICore implements OnDestroy {

	@ViewChild('dialog') dialog: DialogComponent;

	/**登録後自動で閉じるか */
	isSubmitToHide: boolean = true;

	protected isAfterViewInit: boolean = false;
	protected onAfterViewInit: Subject<boolean> = new Subject<boolean>();

	protected componentDestroyed$: Subject<boolean> = new Subject();

	constructor() {
		super();
	}

	ngAfterViewInit() {
		setTimeout(() => {
			this.isAfterViewInit = true;
			this.onAfterViewInit.next(true);
			this.onAfterViewInit.complete
		});
	}

	//dialog表示処理
	public open(): Object {

		if (!this.isAfterViewInit) {
			this.onAfterViewInit
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe(x => {
					this.dialog.open();
				});
		}
		else {
			this.dialog.open();
		}
		return this;
	}

	//非表示処理
	protected hide() {
		this.dialog.close();
	}
}
