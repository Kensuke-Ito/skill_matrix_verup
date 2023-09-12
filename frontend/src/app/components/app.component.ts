import { environment } from "environments/environment";
import { Component, ViewChild } from "@angular/core";
import { DefaultLangChangeEvent, TranslateService } from "@ngx-translate/core";
import { Router, ActivatedRoute, ParamMap, RouterLink } from "@angular/router";
import * as moment from "moment";

import { LoginInfo } from "@cfw/datas";
import { LoginInfoService, StorageService, MessageService, LocalStorageService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ConfigService } from "@app/services/configService";
import { Globals } from "@app/globals";
declare var $: any;

@Component({
	selector: "app-root",
	templateUrl: "./app.component.html",
	styleUrls: ["./app.component.css"],
	providers: [LoginInfoService],
})
export class AppComponent {
	/** 「C」つきユーザーID(右上表示用) */
	userId: string;
	/** システム自体を表示するか */
	isShowSystem: boolean = false;

	lang: string = '';

	/** 権限ごとのタブ表示 */
	tabAuth = {
		TopPage: false,
		skillEdit: false,
		checkTarget: false,
		checkSkillLevel: false,
		mstManage: false,
		exImSkill: false,
		skillSetting: false
	};
	/***********************************
	 * アプリケーション起動時の各種設定
	 * 1.初期urlの設定
	 * 2.タイムロケール
	 * 3.言語設定
	 ***********************************/
	constructor(
		private translateService: TranslateService,
		private route: ActivatedRoute,
		private router: Router,
		private userService: UserService,
		private loadingService: LoadingManageService,
		private messageService: MessageService,
		private configService: ConfigService,
		public globals: Globals,
		private storage: LocalStorageService
	) {
		let params = new URLSearchParams(window.location.search.slice(1));
		// モード遷移
		let mode = params.get("MODE");
		let targetUserId = params.get("SYAIN");

		this.getLang();


		//日本時間を設定
		moment.locale(this.lang);

		//システムの言語初期設定
		this.setLanguage(this.lang);

		//ログイン情報の取得
		this.userService.findUserData().subscribe(
			(x) => {
				this.userId = !!x.userid ? "C" + x.userid : "";
				this.setTabAuth();
				this.globals.usrId = this.userId;
				this.loadingService.hideLoading();
				if (this.tabAuth.TopPage) {
					this.isShowSystem = true;
				} else {
					this.messageService.open(
						this.translateService.instant("error.error"),
						this.translateService.instant("error.authorityError"),
						0,
						4
					);
				}

				//ここから初期表示時画面遷移
				if (
					mode == "evaluate" &&
					!!targetUserId &&
					targetUserId != ""
				) {
					this.router.navigate(["/skillEvaluation"], {
						queryParams: {
							syain: targetUserId,
						},
					});
				} else {
					this.router.navigate(["/skillInput"]);
				}
			},
			(error) => {
				console.error(error);
			}
		);

		//storageのDB連携を無効化
		StorageService.setDefaultURI(undefined);

		this.configService.readVersion();
	}

	//評価者画面に遷移するリンクから直接来たか？
	public isEvalLink(): boolean {
		return !!this.router
			? this.router.url.indexOf("/skillEvaluation") != -1
			: false;
	}

	public setLanguage(lang: string) {
		this.translateService.setDefaultLang(lang);
		this.translateService.use(lang);
	}

	/**
	 * 権限によってタブ表示を設定
	 */
	private setTabAuth() {
		this.tabAuth = {
			TopPage: this.userService.isAuth("authTopPage"),
			skillEdit: this.userService.isAuth("authEditSkillMyself") || this.userService.isAuth("authEditSkillOthers"),
			checkTarget: this.userService.isAuth("authCheckTarget"),
			checkSkillLevel: this.userService.isAuth("authCheckSkillLevel"),
			mstManage: this.userService.isAuth("authManage"),
			skillSetting: this.userService.isAuth("authSkillSetting"),
			exImSkill: this.userService.isAuth("authSkillSetting")
		};
	}
	Onclick(tabId) {
		if (tabId != this.globals.tabId) {
			this.globals.parentMasterId = 0;
		}
		this.globals.requiredExport = false;
		this.globals.requiredImport = false;
		this.globals.tabId = tabId;
		this.globals.viewResult = false;
	}

	public onLangChange(event) {
		this.storage.setStore("lang", event);
	}

	private async getLang() {
		let allCookeis = document.cookie.split(";");
		for (let index = 0; index < allCookeis.length; index++) {
			let isExist = allCookeis[index].includes("ISO639");
			if (isExist) {
				let value = allCookeis[index].split("=");
				const res = await this.userService.getLang(value[1]);
				if (res.errorCode) {
					this.messageService.open(
						this.translateService.instant("error.error"),
						this.translateService.instant("error.databaseError"),
						0,
						4
					);
					return;
				};

				this.lang = res.data ?? "ja";
				document.cookie = document.cookie.replace(allCookeis[index], allCookeis[index] + '; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;');
				this.storage.setStore("lang", this.lang as any);
				return;
			}
		}

		let lang = this.storage.getStore("lang");
		if (!lang || lang == '') {
			lang = "ja";			
		}

		this.lang = lang;
	}
}
