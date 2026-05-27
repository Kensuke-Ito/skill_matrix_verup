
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

import { MstEvalSearchCondition } from "@app/data/manage/mst-eval/mst-eval-search-condition";
import { MstEvalDetailData } from "@app/data/manage/mst-eval/mst-eval-detail-data.model";

@Injectable()
export class MstEvalService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/evaluator/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getMstEvalData(
		cond : MstEvalSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if (!!cond.evalUsrnm && cond.evalUsrnm != "") {
			urlExtend = urlExtend.append("evaluatorName", cond.evalUsrnm);
		}
		if (!!cond.department && cond.department != "") {
			urlExtend = urlExtend.append("departmentCode", cond.department);
		}
		if (!!cond.office && cond.office != "") {
			urlExtend = urlExtend.append("officeId", cond.office);
		}
		if (!!cond.busyo && cond.busyo != "") {
			urlExtend = urlExtend.append("busyoCode", cond.busyo);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/evaluator/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.evaluatorList;
					}),);
				;
	}

	
	public getEval(busyoCode : string): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("busyoCode", busyoCode);
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		return this.httpService
			.get<any>(environment.contextPath + "/api/manage/evaluator/get", {
				withCredentials: true,
				params: urlExtend,
			}).pipe(
			timeout(200000),
			map(x => {
				return x;
			}),);
	}


	/** 評価者追加 */
	public addEval(EditedData : MstEvalDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			evaluatorCode: EditedData.evalCd,
			busyoCode: EditedData.busyoCd,
			evaluatorOrder: EditedData.odr,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/evaluator/insert", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(200000),
			map(x => {
				return x;
			}),);
	}


	/** 評価者更新 */
	public updateEval(EditedData : MstEvalDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			evaluatorSeqno: EditedData.evalSeq,

			evaluatorCode: EditedData.evalCd,
			busyoCode: EditedData.busyoCd,
			evaluatorOrder: EditedData.odr,
		};
		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/evaluator/update", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(200000),
			map(x => {
				return x;
			}),);
	}


	/** 評価者削除 */
	public deleteEval(EditedData : MstEvalDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			evaluatorSeqno: EditedData.evalSeq,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/evaluator/delete", JSON.stringify(jsonVal), {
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