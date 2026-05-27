
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams, HttpHeaders } from "@angular/common/http";
import { Mst } from "@app/data/mst";
import 'rxjs/Rx';
import * as moment from 'moment';
import { environment } from "environments/environment";

import { MstEmpSearchCondition } from "@app/data/manage/mst-emp/mst-emp-search-condition";
import { MstEmpDetailData } from "@app/data/manage/mst-emp/mst-emp-detail-data.model";

@Injectable()
export class MstEmpService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/insiderEmployee/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getMstEmpData(
		cond : MstEmpSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if (!!cond.usrnm && cond.usrnm != "") {
			urlExtend = urlExtend.append("employeeName", cond.usrnm);
		}
		if (!!cond.usrid && cond.usrid != "") {
			urlExtend = urlExtend.append("employeeCode", cond.usrid);
		}
		if (!!cond.department && cond.department != "") {
			urlExtend = urlExtend.append("departmentCode", cond.department);
		}
		if (!!cond.office && cond.office != "") {
			urlExtend = urlExtend.append("officeId", cond.office);
		}
		if (!!cond.category2 && cond.category2 != "") {
			urlExtend = urlExtend.append("categoryNo2", cond.category2);
		}
		if (!!cond.category3 && cond.category3 != "") {
			urlExtend = urlExtend.append("categoryNo3", cond.category3);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/insiderEmployee/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.insiderEmployeeList;
					}),);
				;
	}


	/** 社員追加 */
	public addEmp(EditedData : MstEmpDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			employeeCode: EditedData.usrid,
			busyoNoA: EditedData.busyo1,
			busyoNoB: EditedData.busyo2,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/insiderEmployee/insert", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}


	/** 社員更新 */
	public updateEmp(EditedData : MstEmpDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			employeeSeqno: EditedData.empSeq,
			employeeCode: EditedData.usrid,
			busyoNoA: EditedData.busyo1,
			busyoNoB: EditedData.busyo2,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/insiderEmployee/update", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}


	/** 社員削除 */
	public deleteEmp(EditedData : MstEmpDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			employeeSeqno: EditedData.empSeq,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/insiderEmployee/delete", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}

}