import { Injectable } from '@angular/core'
import { Observable } from "rxjs";
import { map } from 'rxjs/operators';
import { HttpService } from '@cfw/service';
import { environment } from "environments/environment";
// import { Globals } from '@app/globals';
// import { IFile } from '@app/data/DownloadFile';


interface ICount {
	count: number;
	statusCd: string;
	dataList: any;
	data: any;
}

@Injectable()
export class AssignmentService {
	constructor(
		private httpService: HttpService,
	//	public globals: Globals,
	) { 
	}

	public importAssignment(uploadReq: FormData): Observable<ICount> {
        return this.httpService.post<any>(environment.contextPath + '/assignments/importtest', uploadReq).pipe(
            map(x => { return x; }));
	}

}