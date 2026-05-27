
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams, HttpHeaders } from "@angular/common/http";
import { UserService } from "./user.service";
import { SkillInputRow } from "@app/data/skill-input/skill-input-rowdata.model";
import { SkillInputSaveRequest } from "@app/data/skill-input/skill-input-save-request.model";
import { environment } from "environments/environment";
import { SkillInputSelectorRawResponse } from "@app/data/skill-input/skill-input-selector-raw-response";
import { SkillInputExportRequestParam } from "@app/data/skill-input/skill-input-export-request-param.model";

@Injectable()
export class SkillInputService {
	constructor(
		private httpService: HttpService,
		private translate: TranslateService,
		private userService: UserService
	) {}

	/** 初期表示 */
	public getTargetData(target: string, mode: number): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		urlExtend = urlExtend.append("targetUserId", target);
		urlExtend = urlExtend.append("userId", this.userService.userId);
		urlExtend = urlExtend.append("targetUserKind", mode.toString());

		return this.httpService
			.get<any>(
				environment.contextPath + "/api/userSkill/getInitialData",
				{
					withCredentials: true,
					params: urlExtend,
				}
			).pipe(
			timeout(20000),
			map((x) => {
				return x.initialData;
			}),);
	}


	public getBasicInfoOfCSG01(mdlcd:string):Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("mdlcd", mdlcd);
		return this.httpService
			.get<any>(environment.contextPath + "/api/userSkill/getCSG01", {
				withCredentials: true,
				params: urlExtend,
			}).pipe(
			timeout(20000),
			map((x) => {
				return x.data;
			}),);
	}


	/** 中央Gridデータ表示 */
	public getMainGridData(
		target: string,
		year: string,
		condition: SkillInputSelectorRawResponse
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("targetUserId", target);
		urlExtend = urlExtend.append("year", year);
		urlExtend = urlExtend.append("LCCD", condition.lccd);
		urlExtend = urlExtend.append("CLSCD", condition.clscd);
		urlExtend = urlExtend.append("MDLCD", condition.mdlcd);
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		urlExtend = urlExtend.append("userId", this.userService.userId);

		return this.httpService
			.get<any>(environment.contextPath + "/api/userSkill/getData", {
				withCredentials: true,
				params: urlExtend,
			}).pipe(
			timeout(20000),
			map((x) => {
				return x.data;
			}),);
	}

	/** 履歴表示 */
	public getPastData(target: string, year: string): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		urlExtend = urlExtend.append("targetUserId", target);
		urlExtend = urlExtend.append("userId", this.userService.userId);
		//urlExtend = urlExtend.append("targetUserKind", mode.toString());
		urlExtend = urlExtend.append("year", year);

		return this.httpService
			.get<any>(environment.contextPath + "/api/userSkill/getModelList", {
				withCredentials: true,
				params: urlExtend,
			}).pipe(
			timeout(20000),
			map((x) => {
				return x;
			}),);
	}

	/** データベース反映
	 *  mode(ボタン):
	 *  0:保存
	 * 	1:申請
	 * 	2:承認
	 * 	3:返却
	 * 	4:評価者変更
	 */
	public saveTargetData(
		target: string,
		mode: number,
		gridData: SkillInputRow[],
		year: string,
		isEvalutor: boolean,
		selectorData: SkillInputSelectorRawResponse,
		newEvalUser?: string
	): Observable<any> {
		const requestData: SkillInputSaveRequest = {
			skillDataList: gridData.map((val) => {
				return {
					skillCode: val.skillCode,
					INIT: val.init ? 1 : 0,
					TGT: val.target ? 1 : 0,
					RST: val.resultActive ? (val.result ? 1 : 0) : 2,
					TRNG: val.trainingActive ? (val.training ? 1 : 0) : 2,
					VRTRNG: val.vrTrainingActive ? (val.vrTraining ? 1 : 0) : 2,
				};
			}),
			lang: this.translate.getDefaultLang(),
			targetUserId: target,
			year: Number(year),
			newEvaluator: !!newEvalUser ? newEvalUser : "",
			reqType: mode,
			byEvaluator: isEvalutor,
			lccd: Number(selectorData.lccd),
			clscd: Number(selectorData.clscd),
			mdlcd: Number(selectorData.mdlcd),
		};
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		return this.httpService
			.post<any>(
				environment.contextPath + "/api/userSkill/setData",
				JSON.stringify(requestData),
				{
					headers: headers,
					responseType: "text" as "json",
					withCredentials: true,
				}
			).pipe(
			timeout(20000),
			map((x) => {
				return x;
			}),);
	}

	/** Excelファイルエクスポート */
	public exportExcel(
		target: string,
		year: string,
		selectorData: SkillInputSelectorRawResponse
	): Observable<any> {
		const requestData: SkillInputExportRequestParam = {
			year: Number(year),
			lang: this.translate.getDefaultLang(),
			targetUserId: target,
			lccd: Number(selectorData.lccd),
			clscd: Number(selectorData.clscd),
			mdlcd: Number(selectorData.mdlcd),
		};
		const headers = new HttpHeaders({ "Content-Type": "application/json" });
		return this.httpService
			.post<any>(
				environment.contextPath + "/api/userSkill/export",
				JSON.stringify(requestData),
				{
					headers: headers,
					withCredentials: true,
				}
			).pipe(
			timeout(20000),
			map((x) => {
				return x.dataExport;
			}),);
	}

	/** Excelファイルアップロード */
	public uploadExcel(params): Observable<any[]> {
		return this.httpService
			.post<any>(
				environment.contextPath + "/api/userSkill/import",
				params
			).pipe(
			map((x) => {
				return x.importData;
			}));
	}
}
