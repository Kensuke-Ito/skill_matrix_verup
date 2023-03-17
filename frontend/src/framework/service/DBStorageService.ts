/******************
Author: Satoshi Ito
******************/

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from 'environments/environment';
import { Observable } from "rxjs";
import { IStorageData } from '@cfw/datas/IStorageData';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

@Injectable()
export class DBStorageService {

	private hostUrl: string;

	constructor(
		private httpClient: HttpClient
	) {
		this.hostUrl = window.location.protocol + '//' + window.location.hostname;
	}

	public postStore(key: string, value: any, url?: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: boolean;
	}): Observable<any> {

		var data = {
			"host": this.hostUrl,
			"key": key,
			"value": value
		}

		return this.httpClient.post(url, data, {
			withCredentials: true
		}).map(res => {
			return res;
		});
	}

	public getStore(key: string, url?: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: boolean;
	}): Observable<IStorageData> {

		return this.httpClient.get<IStorageData>(url, {
			withCredentials: true,
			params: new HttpParams()
				.set('host', this.hostUrl)
				.set('key', key)
		}).map(res => {
			return res;
		});
	}
}