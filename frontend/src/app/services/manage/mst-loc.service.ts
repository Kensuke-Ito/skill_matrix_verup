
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

import { MstLocationSearchCondition } from "@app/data/manage/mst-loc/mst-loc-search-condition";
import { MstLocationDetailData } from "@app/data/manage/mst-loc/mst-loc-detail-data.model";

@Injectable()
export class MstLocationService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/busyo/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getMstLocationData(
		cond : MstLocationSearchCondition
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
			urlExtend = urlExtend.append("busyoId", cond.busyo);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/busyo/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.busyoList;
					}),);
				;
	}



	/** 項目詳細取得 */
	public getMstLocationDetailData(
		busyoNo : string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("busyoNo", busyoNo);

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/busyo/getDetail", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.busyoDetail;
					}),);

	}

	/** 拠点部署追加 */
	public addMstLocation(EditedData : MstLocationDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			departmentCode: EditedData.department,
			officeId: EditedData.office,
			nameJa: EditedData.busyoNameJA,
			nameEn: EditedData.busyoNameEN,
			nameZh: EditedData.busyoNameZH,
			nameZw: EditedData.busyoNameZW,
			odr: EditedData.odr,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/busyo/insert", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}

	/** 拠点部署更新 */
	public updateMstLocation(EditedData : MstLocationDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			busyoNo: EditedData.busyoCode,
			departmentCode: EditedData.department,
			officeId: EditedData.office,
			nameJa: EditedData.busyoNameJA,
			nameEn: EditedData.busyoNameEN,
			nameZh: EditedData.busyoNameZH,
			nameZw: EditedData.busyoNameZW,
			odr: EditedData.odr,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/busyo/update", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}

	/** 拠点部署削除 */
	public deleteMstLocation(EditedData : MstLocationDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			busyoNo: EditedData.busyoCode,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/busyo/delete", JSON.stringify(jsonVal), {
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