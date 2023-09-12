import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import "rxjs/add/operator/map";
import { HttpService } from "@cfw/service";
import { User } from "@app/data/user";
import { Authority } from "@app/data/authority";
import { AuthorityService } from "./authority.service";
import { environment } from "environments/environment";
import { HttpParams } from "@angular/common/http";

@Injectable()
export class UserService {
	/** ユーザー情報 */
	private user: User;
	/** ユーザーが持つ最大の権限情報  */
	private userAuth: Authority;
	/** ユーザーID */
	get userId(): string {
		return this.user ? this.user.userid : "";
	}
	constructor(
		private httpService: HttpService,
		private authService: AuthorityService
	) {}

	/** UserData 取得 */
	public findUserData(): Observable<User> {
		return this.httpService.get<User>(environment.contextPath + "/api/auth/info").map((x) => {
			const cx: User = {
				authids: x.authids,
				userid: x.userid.slice(1),
				username: x.username,
			};
			this.user = cx;
			this.enableUserAuth();
			return cx;
		});
	}

	/** ユーザー権限生成 */
	private enableUserAuth() {
		this.userAuth = this.authService.generateUserAuth(this.user.authids);
		//this.userAuth = this.authService.generateUserAuth(["指定ユーザロール"])
	}

	/**
	 * ユーザー権限問合せ
	 *
	 * @param auth 要求権限
	 *
	 * @returns 可否
	 */
	public isAuth(auth: string): boolean {
		if (this.userAuth) {
			return this.userAuth[auth];
		}
		return false;
	}

	public getLang(iso639: string): Promise<any>{
		let urlExtend = new HttpParams();
		urlExtend = urlExtend.append("ISO639", iso639);
		return this.httpService.get<any>(environment.contextPath + "/get-lang", {
			withCredentials: true,
			params : urlExtend
		}).toPromise();
	}
}
