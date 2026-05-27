
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { HttpService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Observable } from "rxjs";
import { HttpParams } from "@angular/common/http";
import { environment } from "environments/environment";
import { UserService } from "../user.service";

@Injectable()
export class BaseManageService {
	constructor(
		private httpService: HttpService,
		private translateService: TranslateService,
		private userService: UserService
	) {}

	/** プルダウンデータ取得 */
	public getCondition(): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append(
			"lang",
			this.translateService.getDefaultLang()
		);

		return this.httpService
			.get<any>(
				environment.contextPath +
					"/api/checker/skillTargetBusyo/getOptions",
				{
					withCredentials: true,
					params: urlExtend,
				}
			).pipe(
			timeout(20000));
	}

	/** Gridデータ 取得 */
	public getGridData(skillCode: string, condition): Observable<any> {
		let urlExtend = new HttpParams();

		urlExtend = urlExtend.append("skillCode", skillCode);
		urlExtend = urlExtend.append("selectedType", condition.mode);
		urlExtend = urlExtend.append(
			"lang",
			this.translateService.getDefaultLang()
		);

		if (!!condition.department && condition.department != "") {
			urlExtend = urlExtend.append(
				"departmentCode",
				condition.department
			);
		}

		if (!!condition.office && condition.office != "") {
			urlExtend = urlExtend.append("officeId", condition.office);
		}

		if (!!condition.busyo && condition.busyo != "") {
			urlExtend = urlExtend.append("busyoNo", condition.busyo);
		}

		return this.httpService
			.get<any>(
				environment.contextPath +
					"/api/dialogs/skillTargetBusyo/getList",
				{
					withCredentials: true,
					params: urlExtend,
				}
			).pipe(
			timeout(20000),
			map((x) => x.data),);
	}

	/** 部署設定保存 */
	// public saveBaseData(
	// 	skillCode: string,
	// 	regAry: number[],
	// 	rmvAry: number[]
	// ): Observable<any> {
	// 	let urlExtend = new HttpParams();

	// 	urlExtend = urlExtend.append("skillCode", skillCode);
	// 	urlExtend = urlExtend.append("registerBusyoCodes", regAry.toString());
	// 	urlExtend = urlExtend.append("removeBusyoCodes", rmvAry.toString());
	// 	urlExtend = urlExtend.append(
	// 		"lang",
	// 		this.translateService.getDefaultLang()
	// 	);
	// 	urlExtend = urlExtend.append("userId", this.userService.userId);

	// 	return this.httpService
	// 		.post<any>(
	// 			environment.contextPath +
	// 				"/api/dialogs/skillTargetBusyo/register",
	// 			[],
				
	// 			{
	// 				withCredentials: true,
	// 				params: urlExtend,
	// 			}
	// 		)
	// 		.timeout(20000)
	// 		.map((x) => {
	// 			return x;
	// 		});
	// }
}
