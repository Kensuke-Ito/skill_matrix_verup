/******************
Author: Satoshi Ito
******************/


import {map} from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from "rxjs";


@Injectable()
export class HttpService {

	constructor(
		private httpClient: HttpClient
	) { }

	public get<T>(url: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.get<T>(url, options).pipe(
			map(res => {
				return res;
			}));
	}

	public put<T>(url: string, body: any, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.put<T>(url, body, options).pipe(
			map(res => {
				return res;
			}));
	}

	public post<T>(url: string, body: any, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.post<T>(url, body, options).pipe(
			map(res => {
				return res;
			}));
	}

	public delete<T>(url: string, options?: {
		headers?: HttpHeaders | {
			[header: string]: string | string[];
		};
		observe?: 'body';
		params?: HttpParams | {
			[param: string]: string | string[];
		};
		reportProgress?: boolean;
		responseType?: 'json';
		withCredentials?: true;
	}): Observable<T> {

		return this.httpClient.delete<T>(url, options).pipe(
			map(res => {
				return res;
			}));
	}
}
