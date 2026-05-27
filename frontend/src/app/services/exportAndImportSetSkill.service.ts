
import {of as observableOf,  Observable } from 'rxjs';

import {map,  catchError } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { HttpParams, HttpClient } from "@angular/common/http";
import { Mst } from "@app/data/mst";
import 'rxjs/Rx';
import { environment } from "environments/environment";

import { exportAndImportSetSkillSearchCondition } from "@app/data/exportAndImportSetSkill/exportAndImportSetSkillComponent-search-condition";
import { exportDataContion } from "@app/data/exportAndImportSetSkill/exportDataCondition";

interface ICount {
	count: number;
	statusCd: string;
	dataList: any;
	data: any;
	errorCode : any;
}
@Injectable()
export class exportAndImportSetSkillService {
    constructor(
        private httpService: HttpService,
		private httpClient: HttpClient,
		private translate: TranslateService
    ) { }


	/** 検索結果取得 */
	public exportAndImportSetSkillData(
		cond : exportAndImportSetSkillSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		
		if (!!cond.department && cond.department != "") {
			urlExtend = urlExtend.append("departmentCode", cond.department);
		}
		if (!!cond.office && cond.office != "") {
			urlExtend = urlExtend.append("officeId", cond.office);
		}
		if (!!cond.busyo && cond.busyo != "") {
			urlExtend = urlExtend.append("busyoNo", cond.busyo);
		}
		if(!!cond.lcCode && cond.lcCode != ""){
			urlExtend = urlExtend.append("lcCode", cond.lcCode);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/batchOuput/search", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					map(x => {
						return x.data;
					}));
				;
	}

	
	public async getDataExport(conds: exportDataContion[],year): Promise<ICount> {
		let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang());
		path += '&year='+year
		return await this.httpClient.post<any>(environment.contextPath + '/api/getDataForSetExportSkill' + path, conds)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				if (e.error && e.error.errorCode) {
					a["errorCode"] = e.error.errorCode || "E99";
				}
				return a as ICount;
			})
	}

	
	public getDataExportObservable(conds: exportDataContion[],year): Observable<ICount> {
		let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang());
		path += '&year='+year
		return this.httpClient.post<any>(environment.contextPath + '/api/getDataForSetExportSkill' + path, conds)
		.pipe(catchError(e => observableOf({ errorCode: (e && e.error && e.error.errorCode) ? e.error.errorCode : '500' } as ICount)));
	}

	public async importData(dataImport: any,year): Promise<ICount> {
		let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang());
		path += '&year='+year;
		return await this.httpClient.post<any>(environment.contextPath + '/api/importDataSetSkill' + path, dataImport)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				if (e.error && e.error.errorCode) {
					a["errorCode"] = e.error.errorCode || "E99";
				}
				return a as ICount;
			})
	}

	public async approveModelsForm(modelsForm: any): Promise<ICount> {
		return await this.httpClient.post<any>(environment.contextPath + '/api/approve-user-model', modelsForm)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				if (e.error && e.error.errorCode) {
					a["errorCode"] = e.error.errorCode || "E99";
				}
				return a as ICount;
			})
	}
}
