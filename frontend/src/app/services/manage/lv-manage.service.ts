
import {map, timeout} from 'rxjs/operators';
import { environment } from "environments/environment";
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams, HttpHeaders } from "@angular/common/http";
import { Mst } from "@app/data/mst";
import 'rxjs/Rx';
import * as moment from 'moment';

import { LvManageSearchCondition } from "@app/data/manage/lv-manage/lv-manage-search-condition";
import { LvManageDetailData } from "@app/data/manage/lv-manage/lv-manage-detail-data.model";

@Injectable()
export class LvManageService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/level/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getLvManageData(
		cond : LvManageSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if (!!cond.model && cond.model != "") {
			urlExtend = urlExtend.append("modelCode", cond.model);
		}
		if (!!cond.work && cond.work != "") {
			urlExtend = urlExtend.append("workCode", cond.work);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/level/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.levelList;
					}),);
				;
	}



	/** 項目詳細取得 */
	public getLevelDetailData(
		LevelCode : string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("levelCode", LevelCode);

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/level/getDetail", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.levelDetail;
					}),);

	}


	/** スキル追加 */
	public addLevel(EditedData : LvManageDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			modelCode: EditedData.model,
			workCode: EditedData.work,
			levelValue: EditedData.lv,
			requestNumber: EditedData.requireCount,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/level/insert", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}

	 public checkRequired(EditedData : LvManageDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			levelSeqNo: EditedData.lvCd,
			modelCode: EditedData.model,
			workCode: EditedData.work,
			levelValue: EditedData.lv,
			requestNumber: EditedData.requireCount,
		};

		return  this.httpService
			.post<any>(environment.contextPath + "/api/manage/level/checkRequired", JSON.stringify(jsonVal), {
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
	public updateLevel(EditedData : LvManageDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			levelSeqNo: EditedData.lvCd,

			modelCode: EditedData.model,
			workCode: EditedData.work,
			levelValue: EditedData.lv,
			requestNumber: EditedData.requireCount,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/level/update", JSON.stringify(jsonVal), {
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
	public deleteLevel(EditedData : LvManageDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			levelSeqNo: EditedData.lvCd,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/level/delete", JSON.stringify(jsonVal), {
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