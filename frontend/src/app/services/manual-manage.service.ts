
import {map, timeout} from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpParams, HttpClient } from "@angular/common/http";
import { TranslateService } from "@ngx-translate/core";
import { UserService } from "./user.service";
import { HttpService } from "@cfw/service";
import { environment } from "environments/environment";
import { ManualRow } from "@app/data/manual-manage/manual-row";

import * as moment from "moment";


@Injectable()
export class ManualManageService {
	constructor(
		private httpService: HttpService,
		private httpClient: HttpClient,
		private translateService: TranslateService,
		private userService: UserService
	) {}

	/** ファイル一覧取得 */
	public getFileList(
		skillCode: string,
		lang: string
	): Observable<ManualRow[]> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", lang);
		urlExtend = urlExtend.append("skillCode", skillCode);
		urlExtend = urlExtend.append("userId", this.userService.userId);

		return this.httpService
			.get<any>(environment.contextPath + "/api/dialogs/manual/getList", {
				withCredentials: true,
				params: urlExtend,
			}).pipe(
			timeout(20000),
			map((x) => {
				return x.data.map((v) => {
					return {
						no: v.no,
						manualSeq: v.manualSeq,
						manualName: v.manualName,
						manualUrl: v.manualUrl,
						dyset: v.dyset
							? moment(v.dyset, "YYYYMMDDHHmmss").format(
									"YYYY/MM/DD"
							  )
							: "",
					} as ManualRow;
				});
			}),);
	}

	/** ファイルダウンロード */
	// public downloadFile(
	// 	skillCode: string,
	// 	lang: string,
	// 	fileSeqNo: string
	// ): Observable<any> {
	// 	let urlExtend = new HttpParams();
	// 	urlExtend = urlExtend.append("lang", lang);
	// 	urlExtend = urlExtend.append("skillCode", skillCode);
	// 	urlExtend = urlExtend.append("FileSeqNo", fileSeqNo);
	// 	urlExtend = urlExtend.append("userId", this.userService.userId);

	// 	return this.httpClient
	// 		.post(
	// 			environment.contextPath + "/api/dialogs/manual/download",
	// 			{},
	// 			{
	// 				withCredentials: true,
	// 				params: urlExtend,
	// 				responseType: "blob",
	// 			}
	// 		)
	// 		.timeout(20000)
	// 		.map((x) => {
	// 			return x;
	// 		});
	// }

	// public downloadVideo(
	// 	skillCode: string,
	// 	lang: string,
	// 	fileSeqNo: string
	// ): Observable<any> {
	// 	let urlExtend = new HttpParams();
	// 	urlExtend = urlExtend.append("lang", lang);
	// 	urlExtend = urlExtend.append("skillCode", skillCode);
	// 	urlExtend = urlExtend.append("FileSeqNo", fileSeqNo);
	// 	urlExtend = urlExtend.append("userId", this.userService.userId);

	// 	return this.httpClient
	// 		.post(
	// 			environment.contextPath + "/api/dialogs/manual/downloadvideo",
	// 			{},
	// 			{
	// 				withCredentials: true,
	// 				params: urlExtend,
	// 				responseType: "blob",
	// 			}
	// 		)
	// 		.timeout(20000)
	// 		.map((x) => {
	// 			return x;
	// 		});
	// }

	/** ファイルアップロード */
	uploadFile(params): Observable<any> {
		let urlExtend = new HttpParams();
		return this.httpService
			.post<any>(
				environment.contextPath + "/api/dialogs/manual/upload",
				params,
				{
					withCredentials: true,
					params: urlExtend,
				}
			).pipe(
			map((x) => {
				return x.data.map((v) => {
					return {
						no: v.no,
						manualSeq: v.manualSeq,
						manualName: v.manualName,
						manualUrl: v.manualUrl,
						dyset: v.dyset
							? moment(v.dyset, "YYYYMMDDHHmmss").format(
									"YYYY/MM/DD"
							  )
							: "",
					} as ManualRow;
				});
			}));
	}



	/** ファイル消す */
	deleteFile(
		skillCode: string,
		lang: string,
		manualSeq: string
	): Observable<any> {
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("lang", lang);
		urlExtend = urlExtend.append("skillCode", skillCode);
		urlExtend = urlExtend.append("manualSeq", manualSeq);
		urlExtend = urlExtend.append("targetUserId", this.userService.userId);
		return this.httpService
			.post<any>(
				environment.contextPath + "/api/dialogs/manual/delete",
				{},
				{
					withCredentials: true,
					params: urlExtend,
				}
			).pipe(
			map((x) => {
				return x.data.map((v) => {
					return {
						no: v.no,
						manualSeq: v.manualSeq,
						manualName: v.manualName,
						manualUrl: v.manualUrl,
						dyset: v.dyset
							? moment(v.dyset, "YYYYMMDDHHmmss").format(
									"YYYY/MM/DD"
							  )
							: "",
					} as ManualRow;
				});
			}));
	}
}
