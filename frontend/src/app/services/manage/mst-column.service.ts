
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

import { MstColumnSearchTargetCondition } from "@app/data/manage/mst-column/mst-column-search-condition";
import { MstColumnDetailData } from "@app/data/manage/mst-column/mst-column-detail-data.model";
import { advanceActivatedRoute } from "@angular/router/src/router_state";

@Injectable()
export class MstColumnService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/**
	 * 操作対象マスタごとの基本URLの生成
	 * @param target 検索条件欄の選択状況
	 */
	private defineBasePath(
		target : MstColumnSearchTargetCondition
	): String {
		let basePath = environment.contextPath + "/api/manage/column" ;
		switch (target){
			case MstColumnSearchTargetCondition.Department :
				basePath = basePath + "/department";
				break;
			case MstColumnSearchTargetCondition.LC :
				basePath = basePath + "/lc";
				break;
			case MstColumnSearchTargetCondition.Cls :
				basePath = basePath + "/class";
				break;
			case MstColumnSearchTargetCondition.Model :
				basePath = basePath + "/model";
				break;
			case MstColumnSearchTargetCondition.Work :
				basePath = basePath + "/work";
				break;
			case MstColumnSearchTargetCondition.Parts :
				basePath = basePath + "/parts";
				break;
			case MstColumnSearchTargetCondition.CsBusinessOffice :
				basePath = basePath + "/CsBusinessOffice";
				break;
			default :
				throw new Error("Column not Selected.");
		}
		return basePath;
	}

	/** 検索結果取得 */
	public getMstColumnData(
		target : MstColumnSearchTargetCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		return this.httpService
					.get<any>( (this.defineBasePath(target) + "/getList"), {
							withCredentials: true,
							params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.columnList;
					}),);
				;
	}

	/** 項目詳細取得 */
	public getColumnDetailData(
		target : MstColumnSearchTargetCondition,
		columnId : string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("columnCode", columnId);
		return this.httpService
					.get<any>( (this.defineBasePath(target) + "/getDetail"), {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.columnDetail;
					}),);
	}

	/** スキル追加 */
	public addColumn(
		EditedData : MstColumnDetailData
	): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			nameJa: EditedData.columnNameJA,
			nameEn: EditedData.columnNameEN,
			nameZh: EditedData.columnNameZH,
			nameZw: EditedData.columnNameZW,
			odr: EditedData.odr,
			lcList : EditedData.lcList,
			businessNo: EditedData.businessNo
		};
		return this.httpService
			.post<any>( (this.defineBasePath(EditedData.target) + "/insert"), JSON.stringify(jsonVal), {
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
	public updateColumn(
		EditedData : MstColumnDetailData
	): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			columnCode: EditedData.columnId,
			nameJa: EditedData.columnNameJA,
			nameEn: EditedData.columnNameEN,
			nameZh: EditedData.columnNameZH,
			nameZw: EditedData.columnNameZW,
			odr: EditedData.odr,
			lcList : EditedData.lcList,
			businessNo: EditedData.businessNo
		};
		return this.httpService
			.post<any>( (this.defineBasePath(EditedData.target) + "/update"), JSON.stringify(jsonVal), {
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
	public deleteColumn(
		EditedData : MstColumnDetailData
	): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			columnCode: EditedData.columnId,
		};
		return this.httpService
			.post<any>( (this.defineBasePath(EditedData.target) + "/delete"), JSON.stringify(jsonVal), {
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