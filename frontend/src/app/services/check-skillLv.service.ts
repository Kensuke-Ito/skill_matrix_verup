
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams, HttpClient } from "@angular/common/http";
import { Mst } from "@app/data/mst";
import 'rxjs/Rx';
import { environment } from "environments/environment";

import { checkSkillLvSearchCondition } from "@app/data/check-skillLv/check-skillLv-search-condition";

@Injectable()
export class checkSkillLvService {
    constructor(
        private httpService: HttpService,
		private httpClient: HttpClient,
		private translate: TranslateService
    ) { }

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());

        return this.httpService
                    .get<any>(environment.contextPath + "/api/checker/skillLv/getOptions", {
                        withCredentials: true,
						params: urlExtend,
                    }).pipe(
					timeout(20000))
					;
	}



	/** 検索結果取得 */
	public getSkillLvData(
		cond : checkSkillLvSearchCondition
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
		if (!!cond.level && cond.level != "") {
			urlExtend = urlExtend.append("level", cond.level);
		}
		if(!!cond.lcCode && cond.lcCode != ""){
			urlExtend = urlExtend.append("lcCode", cond.lcCode);
		}
		if(!!cond.year && cond.year != ""){
			urlExtend = urlExtend.append("year", cond.year);
		}

		return this.httpService
					.get<any>(environment.contextPath + "/api/checker/skillLv/search", {
						withCredentials: true,
						params: urlExtend,
					}).pipe(
					timeout(20000),
					map(x => {
						return x.result;
					}),);
				;
	}


	/** ファイルダウンロード */
	public downloadFile(
		cond : checkSkillLvSearchCondition
	): Observable<any> {
		let urlExtend = new HttpParams();
        
		urlExtend = urlExtend.append("lang", this.translate.getDefaultLang());
		if(!!cond.lcCode && cond.lcCode != ""){
            urlExtend = urlExtend.append("lcCode", cond.lcCode);
        }
        if(!!cond.cls && cond.cls != ""){
            urlExtend = urlExtend.append("classCode", cond.cls);
        }
        if(!!cond.model && cond.model != ""){
            urlExtend = urlExtend.append("modelCode", cond.model);
        }
        if(!!cond.usrid && cond.usrid != ""){
            urlExtend = urlExtend.append("employeeCode", cond.usrid);
        }
        if(!!cond.usrnm && cond.usrnm != ""){
            urlExtend = urlExtend.append("employeeName", cond.usrnm);
        }
        if(!!cond.busyo && cond.busyo != ""){
            urlExtend = urlExtend.append("busyoNo", cond.busyo);
        }
        if(!!cond.department && cond.department != ""){
            urlExtend = urlExtend.append("departmentCode", cond.department);
        }
        if(!!cond.office && cond.office != ""){
            urlExtend = urlExtend.append("officeId", cond.office);
        }
        if(!!cond.level && cond.level != ""){
            urlExtend = urlExtend.append("lv", cond.level);
        }
		if(!!cond.year && cond.year != ""){
			urlExtend = urlExtend.append("year", cond.year);
		}
		return this.httpClient
			.post(
				environment.contextPath + "/api/checker/skillLv/export",
				{},
				{
					withCredentials: true,
					params: urlExtend,
					responseType: "blob",
                    observe: 'response',
				}
			).pipe(
			timeout(900000),
			map((x) => {
				return x;
			}),);
	}
}
