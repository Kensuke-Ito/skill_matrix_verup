/******************
Author: Satoshi Ito
******************/

import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable } from "rxjs";
import { Subject } from "rxjs/Subject";

import { LocalStorageService } from '@cfw-service/localStorageService';
import { DBStorageService } from '@cfw-service/DBStorageService';
import { IStorageData } from '@cfw/datas/IStorageData';

@Injectable()
export class StorageService {

	private static defaultURI: string = `/api/store`;

	constructor(
		private DBStorage: DBStorageService,
		private localStorage: LocalStorageService
	) {
	}

	public static getDefaultURI(): string {
		return StorageService.defaultURI;
	}
	public static setDefaultURI(uri: string) {
		StorageService.defaultURI = uri;
	}

	private getSystemPrefix(): string {
		if (typeof environment['systemID'] === 'undefined') {
			console.error("null or undefined has no properties: " + 'systemID');
			return null;
		}
		return environment['systemID'];
	}

	public setStorageData(key: string, value: IStorageData, url?: string): void {

		var prefix = this.getSystemPrefix();
		if (prefix === null) {
			throw new Error("It could not be saved");
		}
		key = prefix + "_" + key;

		if (url == undefined) {
			url = StorageService.defaultURI;
		}

		this.localStorage.setStore(key, value)
		value.setVersion(value.getVersion() + 1);

		if (url == undefined) {
			return;
		}
		
		this.DBStorage.postStore(key, value, url)
			.subscribe(data => {
			}, error => {
				console.error(error);
			});		
	}

	public getStorageData(key: string, url?: string): Observable<any> {

		var prefix = this.getSystemPrefix();
		if (prefix === null) {
			throw new Error("It could not be saved");
		}
		key = prefix + "_" + key;

		if (url == undefined) {
			url = StorageService.defaultURI;
		}

		let storeValue = this.localStorage.getStore(key) as IStorageData;

		if (url == undefined) {
			return Observable.from([storeValue]);
		}

		try {
			return this.DBStorage.getStore(key, url)
				.map(DBValue => {
					//db と localでversionに差異があった最新を優先する
					if (storeValue.getVersion >= DBValue.getVersion) {
						return storeValue;
					}
					else {
						return DBValue;
					}
				}).catch(error => {
					console.error(error);
					return Observable.throw(storeValue);
				});
		}
		catch (error) {
			console.error(error);
			//dbからの取得に失敗した場合localを優先
			return Observable.from([storeValue]);
		}
	}
}