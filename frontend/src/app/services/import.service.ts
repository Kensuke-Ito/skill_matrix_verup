import { Injectable } from '@angular/core'
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import { HttpService } from '@cfw/service';
import { environment } from "environments/environment";
import { HttpHeaders } from '@angular/common/http';
// import { Globals } from '@app/globals';
// import { IFile } from '@app/data/DownloadFile';


interface ICount {
	count: number;
	statusCd: string;
	dataList: any;
	data: any;
}

@Injectable()
export class ImportService {
	constructor(
		private httpService: HttpService,
	//	public globals: Globals,
	) { 
	}

	public importExcel(uploadReq: FormData,parentMasterId): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcel?parentMasterId='+ parentMasterId || '', uploadReq).pipe(
            map(x => { return x; }));
	}

	public checkVersion(uploadReq: FormData,parentMasterId): Observable<any>{
		return this.httpService.post<any>(environment.contextPath + '/api/checkVersion?parentMasterId='+ parentMasterId || '', uploadReq).pipe(
            map(x => { return x; }));
	}

	public importExcelSkillMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelSkillMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelLvMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelLvMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelEvalMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelEvalMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelEmpMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelEmpMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelPartnerMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelPartnerMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelBusyoMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelBusyoMaster', data).pipe(
            map(x => { return x; }));
	}

	public importExcelColumnMaster(data): Observable<any> {
        return this.httpService.post<any>(environment.contextPath + '/api/importExcelColumnMaster', data).pipe(
            map(x => { return x; }));
	}



}