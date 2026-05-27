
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

import { MstPartnerSearchCondition } from "@app/data/manage/mst-partner/mst-partner-search-condition";
import { MstPartnerDetailData } from "@app/data/manage/mst-partner/mst-partner-detail-data.model";

@Injectable()
export class MstPartnerService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/partnerEmployee/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getMstPartnerData(
		cond : MstPartnerSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if (!!cond.usrnm && cond.usrnm != "") {
			urlExtend = urlExtend.append("employeeName", cond.usrnm);
		}
		if (!!cond.usrid && cond.usrid != "") {
			urlExtend = urlExtend.append("employeeCode", cond.usrid);
		}
		if (!!cond.busyo && cond.busyo != "") {
			urlExtend = urlExtend.append("busyoNo", cond.busyo);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/partnerEmployee/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						//console.log(x)
						return x.partnerEmployeeList;
					}),);
				;
	}



	/** 項目詳細取得 */
	public getPartnerDetailData(
		PartnerCode : string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("skillCode", PartnerCode);

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/partnerEmployee/getDetail", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.skillDetail;
					}),);

	}


	/** スキル追加 */
	public addPartner(EditedData : MstPartnerDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			busyoNoA: EditedData.category2,
			busyoNoB: EditedData.category3,
			employeeName: EditedData.usrnm,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/partnerEmployee/insert", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}


	/** スキル更新 */
	public updatePartner(EditedData : MstPartnerDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			employeeCode: EditedData.usrid,
			busyoNoA: EditedData.category2,
			busyoNoB: EditedData.category3,
			employeeName: EditedData.usrnm,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/partnerEmployee/update", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}


	/** スキル削除 */
	public deletePartner(EditedData : MstPartnerDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			employeeCode: EditedData.usrid,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/partnerEmployee/delete", JSON.stringify(jsonVal), {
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