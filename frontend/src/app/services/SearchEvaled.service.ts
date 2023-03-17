import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { HttpService } from '@cfw/service';
import { TranslateService } from "@ngx-translate/core";
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import { HttpParams, HttpHeaders } from "@angular/common/http";
import {EvaledUserConditionDomain} from '@app/data/SearchEvaled/evaledUserConditionDomain'
import { raceStatic } from 'rxjs/operator/race';
import { environment } from "environments/environment";

@Injectable()
export class SearchEvaledService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }


	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/dialogs/evaledUser/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    })
					.timeout(20000)
					;
	}


	/*被評価者の検索*/
	public getEvaledUser(cond : EvaledUserConditionDomain):Observable<any[]>{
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
		if (!!cond.model && cond.model != "") {
			urlExtend = urlExtend.append("modelCode", cond.model);
		}
		if (!!cond.status && cond.status != "") {
			urlExtend = urlExtend.append("statusCode", cond.status);
		}
		if (!!cond.usrnm && cond.usrnm != "") {
			urlExtend = urlExtend.append("employeeName", cond.usrnm);
		}
		if (!!cond.usrid && cond.usrid != "") {
			urlExtend = urlExtend.append("employeeCode", cond.usrid);
		}
		if (!!cond.evalUsrid && cond.evalUsrid != "") {
			urlExtend = urlExtend.append("evalUsrid", cond.evalUsrid);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/dialogs/evaledUser/search", {
						withCredentials: true,
						params: urlExtend,
					})
					.timeout(20000)
					.map(x => {
						return x.searchResult;
					});
	}

}
