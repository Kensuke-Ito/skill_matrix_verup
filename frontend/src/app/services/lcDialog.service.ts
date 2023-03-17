import { Injectable } from '@angular/core'
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import { environment } from "environments/environment";
import { HttpClient } from '@angular/common/http';


interface ICount {
	count: number;
	statusCd: string;
	dataList: any;
	data: any;
	errorCode : any;
}

@Injectable()
export class LcDialogService {
	constructor(
		private http: HttpClient
	) { }

	public async getLCs(searchCon): Promise<ICount> {
		return await this.http.get<any>(environment.contextPath + '/api/lcDialog/getLCs?lcCon='+( searchCon || ''))
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

	

}