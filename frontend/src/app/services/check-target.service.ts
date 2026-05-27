
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams, HttpHeaders } from "@angular/common/http";
import { Mst } from "@app/data/mst";
import 'rxjs/Rx';
import { environment } from "environments/environment";

import { checkTargetSearchCondition } from "@app/data/check-target/check-target-search-condition";

@Injectable()
export class checkTargetService {
    constructor(
        private httpService: HttpService,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/checker/target/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getTargetData(
		cond : checkTargetSearchCondition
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
			urlExtend = urlExtend.append("busyoNo", cond.busyo);
		}
		if (!!cond.evalUsrid && cond.evalUsrid != "") {
			urlExtend = urlExtend.append("evaluatorCode", cond.evalUsrid);
		}
		if (!!cond.evalUsrnm && cond.evalUsrnm != "") {
			urlExtend = urlExtend.append("evaluatorName", cond.evalUsrnm);
		}
		if (!!cond.usrid && cond.usrid != "") {
			urlExtend = urlExtend.append("employeeCode", cond.usrid);
		}
		if (!!cond.usrnm && cond.usrnm != "") {
			urlExtend = urlExtend.append("employeeName", cond.usrnm);
		}
		if (!!cond.cls && cond.cls != "") {
			urlExtend = urlExtend.append("classCode", cond.cls);
		}
		if (!!cond.model && cond.model != "") {
			urlExtend = urlExtend.append("modelCode", cond.model);
		}
		if (!!cond.isCompleted && cond.isCompleted != "") {
			urlExtend = urlExtend.append("targetAchived", cond.isCompleted);
		}
		if (!!cond.lcCode && cond.lcCode != "") {
			urlExtend = urlExtend.append("lcCode", cond.lcCode);
		}


		return this.httpService
					.get<any>(environment.contextPath + "/api/checker/target/search", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.result;
					}),);
				;
	}
}