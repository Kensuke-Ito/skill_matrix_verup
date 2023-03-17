/******************
Author: Satoshi Ito
******************/

import { Injectable } from '@angular/core';
import { IStorageData } from '@cfw/datas/IStorageData';
import * as store from 'store';

@Injectable()
export class LocalStorageService {

	constructor() { }

	public setStore(key: string, value: IStorageData): void {
		store.set(key, value);
	}

	public getStore(key: string): any {
		return store.get(key);
	}
}