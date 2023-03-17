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
export class SkillSettingService {
	constructor(
		private http: HttpClient
	) { }

	public async getOptions(lang): Promise<ICount> {
		return await this.http.get<any>(environment.contextPath + '/api/skillSetting/getOptions?lang='+( lang || ''))
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

	public async getSkillSetting(searchDomain,lang): Promise<ICount> {
		return await this.http.post<any>(environment.contextPath + '/api/skillSetting/SkillSettings?lang='+( lang || 'ja') , searchDomain)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

	public async updateSkillSetting(data): Promise<ICount> {
		return await this.http.put<any>(environment.contextPath + '/api/skillSetting/SkillSettings', data)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

	public async getNextYear(busyoNo): Promise<ICount> {
		return await this.http.get<any>(environment.contextPath + '/api/skillSetting/getNextYear?busyoNo='+( busyoNo || ''))
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

	public async registNextYearSkill(busyoNo,year): Promise<ICount> {
		return await this.http.put<any>(environment.contextPath + '/api/skillSetting/registNextYearSkill?busyoNo='+( busyoNo || '')+'&year='+( year || ''), null)
			.toPromise().then(res => res as ICount)
			.catch(e => {
				let a = {};
				a["errorCode"] = e.error.errorCode || "E99"
				return a as ICount;
			})
	}

}