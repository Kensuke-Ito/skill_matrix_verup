/******************
Author: Satoshi Ito
******************/


import {map} from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from "rxjs";

import { LoginInfo } from '@cfw/datas/loginInfo';

@Injectable()
export class LoginInfoService {

	static defaultURI: string = `/api/loginInfo`;
	public static getDefaultURI(): string {
		return LoginInfoService.defaultURI;
	}
	public static setDefaultURI(uri: string) {
		LoginInfoService.defaultURI = uri;
	}

	constructor(
		private httpClient: HttpClient
	) { }

	public getLoginInfo<T extends LoginInfo>(url?: string, options?: {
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
	}): Observable<T> {

		if (url == undefined) {
			url = LoginInfoService.defaultURI;
		}

		return this.httpClient.get<T>(url, {
			withCredentials: true
		}).pipe(map(res => {			
			return res['loginInfo'];
		}));
	}
}