import { Injectable } from '@angular/core'
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import { HttpService } from '@cfw/service';
import { environment } from "environments/environment";
import { HttpHeaders, HttpParams, HttpClient } from '@angular/common/http';
import { IFile } from '@cfw/datas/DownloadFile';
import { SkillRegisterSearchCondition } from '@app/data/manage/skill-register/skill-register-search-condition';
import { TranslateService } from '@ngx-translate/core';
import { Globals } from '@app/globals';
import { MstColumnSearchTargetCondition } from '@app/data/manage/mst-column/mst-column-search-condition';

// import { Globals } from '@app/globals';
// import { IFile } from '@app/data/DownloadFile';


interface ICount {
	count: number;
	statusCd: string;
	dataList: any;
	data: any;
}

@Injectable()
export class ExportMasterService {
	constructor(
		private httpService: HttpService,
		private translate: TranslateService,
		public globals: Globals,
		private httpClient: HttpClient
	) { 
	}

	
	public async exportDataSkill(skillList: any[]): Promise<ICount> {
		let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
		return await this.httpClient.post<any>(environment.contextPath + '/api/getDataForExportSkill' + path, skillList)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				if (e.error && e.error.errorCode) {
					a["errorCode"] = e.error.errorCode;
				}
				return a as ICount;
			})
	}

	// public async exportDataLevel(searchCondition): Promise<ICount> {
	// 	
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataLevel' + path ,searchCondition)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

	// public async exportDataEval(searchCondition): Promise<ICount> {
	// 	let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataEval' + path ,searchCondition)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

	// public async exportDataEmp(searchCondition): Promise<ICount> {
	// 	let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataEmp' + path ,searchCondition)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

	// public async exportDataPartner(searchCondition): Promise<ICount> {
	// 	let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataPartner' + path ,searchCondition)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

	// public async exportDataLoc(searchCondition): Promise<ICount> {
	// 	let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataLoc' + path ,searchCondition)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

	// private returnColumn(
	// 	target : MstColumnSearchTargetCondition
	// ): String {
	// 	switch (target[0]){
	// 		case MstColumnSearchTargetCondition.Department :
	// 			return "1";
	// 		case MstColumnSearchTargetCondition.LC :
	// 			return "2"
	// 		case MstColumnSearchTargetCondition.Cls :
	// 			return "3"
	// 		case MstColumnSearchTargetCondition.Model :
	// 			return "4"
	// 		case MstColumnSearchTargetCondition.Work :
	// 			return "5"
	// 		case MstColumnSearchTargetCondition.Parts :
	// 			return "6"
	// 		default :
	// 			throw new Error("Column not Selected.");
	// 	}
	// }
	// public async exportDataColumn(searchCondition: MstColumnSearchTargetCondition): Promise<ICount> {
	// 	let path ='?lang='+encodeURIComponent(this.translate.getDefaultLang())
	// 		+'&column=' + this.returnColumn(searchCondition)
	// 	return await this.httpClient.post<any>(environment.contextPath + '/api/exportDataColumn' + path,null)
	// 		.toPromise().then(res => res as ICount)
	// 		.catch(e => {
	// 			let a = {};
	// 			if (e.error && e.error.errorCode) {
	// 				a["errorCode"] = e.error.errorCode;
	// 			}
	// 			return a as ICount;
	// 		})
	// }

}