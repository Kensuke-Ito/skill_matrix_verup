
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

import { SkillRegisterSearchCondition } from "@app/data/manage/skill-register/skill-register-search-condition";
import { SkillRegisterDetailData } from "@app/data/manage/skill-register/skill-register-detail-data.model";
import { UserService } from "../user.service";

@Injectable()
export class SkillRegisterService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService,
		private userService: UserService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/manage/skill/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getSkillRegisterData(
		cond : SkillRegisterSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if (!!cond.lc && cond.lc != "") {
			urlExtend = urlExtend.append("lcCode", cond.lc);
		}
		if (!!cond.cls && cond.cls != "") {
			urlExtend = urlExtend.append("classCode", cond.cls);
		}
		if (!!cond.model && cond.model != "") {
			urlExtend = urlExtend.append("modelCode", cond.model);
		}
		if (!!cond.work && cond.work != "") {
			urlExtend = urlExtend.append("workCode", cond.work);
		}
		if (!!cond.parts && cond.parts != "") {
			urlExtend = urlExtend.append("partsCode", cond.parts);
		}
		if (!!cond.skillRequired && cond.skillRequired != 0) {
			urlExtend = urlExtend.append("skillRequired", cond.skillRequired.toString());
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/skill/getList", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.skillList;
					}),);
				;
	}



	/** 項目詳細取得 */
	public getSkillDetailData(
		SkillCode : string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("skillCode", SkillCode);

		return this.httpService
					.get<any>(environment.contextPath + "/api/manage/skill/getDetail", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.skillDetail;
					}),);

	}


	/** スキル追加 */
	public addSkill(EditedData : SkillRegisterDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			lcCode: EditedData.lc,
			classCode: EditedData.cls,
			modelCode: EditedData.model,
			workCode: EditedData.work,
			partsCode: EditedData.parts,

			name_ja: EditedData.skillNameJA,
			detail_ja: EditedData.skillDetailJA,
			name_en: EditedData.skillNameEN,
			detail_en: EditedData.skillDetailEN,
			name_zh: EditedData.skillNameZH,
			detail_zh: EditedData.skillDetailZH,
			name_zw: EditedData.skillNameZW,
			requiredFlg: EditedData.requiredFlg,
			detail_zw: EditedData.skillDetailZW,

			odr: EditedData.odr,
			dayEnable: (EditedData.dayEnable == "" || EditedData.dayEnable == null || EditedData.dayEnable == undefined) 
							? null 
							: moment(EditedData.dayEnable).format("YYYYMMDD"),
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/skill/insert", JSON.stringify(jsonVal), {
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
	public updateSkill(EditedData : SkillRegisterDetailData,regAry: number[],rmvAry: number[], registerManual: any[], removeManual: any[]): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			skillCode: EditedData.sklCd,

			lcCode: EditedData.lc,
			classCode: EditedData.cls,
			modelCode: EditedData.model,
			workCode: EditedData.work,
			partsCode: EditedData.parts,

			name_ja: EditedData.skillNameJA,
			detail_ja: EditedData.skillDetailJA,
			name_en: EditedData.skillNameEN,
			detail_en: EditedData.skillDetailEN,
			name_zh: EditedData.skillNameZH,
			detail_zh: EditedData.skillDetailZH,
			name_zw: EditedData.skillNameZW,
			detail_zw: EditedData.skillDetailZW,
			requiredFlg: EditedData.requiredFlg,
			odr: EditedData.odr,
			dayEnable: (EditedData.dayEnable == "" || EditedData.dayEnable == null || EditedData.dayEnable == undefined) 
							? null 
							: moment(EditedData.dayEnable).format("YYYYMMDD"),
			registerManual: registerManual,
			removeManual: removeManual
		};
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("registerBusyoCodes", regAry.toString());
		urlExtend = urlExtend.append("removeBusyoCodes", rmvAry.toString());
		urlExtend = urlExtend.append(
			"lang",
			this.translate.getDefaultLang()
		);
		// urlExtend = urlExtend.append("registerManual", registerManual.toString());
		// urlExtend = urlExtend.append("removeManual", removeManual.toString());

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/skill/update",JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json",
				params: urlExtend,				
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}


	/** スキル削除 */
	public deleteSkill(EditedData : SkillRegisterDetailData): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			skillCode: EditedData.sklCd,
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/skill/delete", JSON.stringify(jsonVal), {
				headers: headers,
				withCredentials: true,
				responseType: "text" as "json"
			}).pipe(
			timeout(20000),
			map(x => {
				return x;
			}),);
	}

	
	/** 来期スキル作成 */
	public CreateNextYear(nextYear : String): Observable<any> {
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		const jsonVal = { 
			nextYear: nextYear
		};

		return this.httpService
			.post<any>(environment.contextPath + "/api/manage/skill/createNextYearSkill", JSON.stringify(jsonVal), {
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