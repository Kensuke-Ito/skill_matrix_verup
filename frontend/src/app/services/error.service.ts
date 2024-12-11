import { Injectable, Injector } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { LoadingManageService } from "./loading-manage.service";
import { MessageService } from "@cfw/service";
import { environment } from "environments/environment";
import { MessageDialog } from "@cfw/ui";


@Injectable()
export class ErrorService {
	/** エラー発生時にmessageServiceをDI。 */
	private messageService;
	/** エラー発生時にloadingServiceをDI。 */
	private loadingService;

	constructor(private translate: TranslateService, private injector: Injector) {}

	chkError(error, opr?: "insert" | "update" | "delete" | null): string {
		console.error(error);

		//なぜかJSON文字列になってる問題の暫定回避
		if(typeof error.error == "string"){
			error.error = JSON.parse(error.error);
		}

		if (error.name) {
			if (error.name == "TimeoutError") {
				return this.translate.instant("error.telegramTimeout");
			}
		}


		// コネクションエラー
		if (error.status == 400 || error.status == 0) {
			return this.translate.instant("error.notConnect");
		}
		// 認証エラー
		if (error.status == 403) {
			return this.translate.instant("error.telegramFormatError");
		}
		// データロック
		else if (error.status == 409) {
			return this.translate.instant("error.optimisticLockError");
		}
		// 権限エラー
		else if (error.status == 412) {
			return this.translate.instant("error.authorityError");
		}
		// データ範囲外エラー
		else if (error.status == 416) {
			return this.translate.instant("error.telegramFormatError");
		}
		//BackEndエラー（DB・Javaエラー）
		else if (error.status == 500) {
			var errval: string = error.error.exception;
			var msg: string = error.error.message;
			if (!errval) {
				return this.translate.instant("error.systemError");
			}
			if (
				errval.startsWith("org.springframework.jdbc") ||
				errval.startsWith("org.springframework.dao.DataIntegrityViolationException") ||
				errval.startsWith("java.sql.SQLException")
			) {
				if (msg.indexOf("ORA-20901") != -1 || msg.indexOf("ORA-20900") != -1) {
					return this.translate.instant("error.uniqueConstraintError");
				} else {
					return this.translate.instant("error.databaseError");
				}
			} else if (errval.startsWith("org.springframework.dao.DuplicateKeyException")) {
				return this.translate.instant("error.uniqueConstraintError");
			} else if (errval.startsWith("org.springframework.dao.QueryTimeoutException")) {
				return this.translate.instant("error.telegramTimeout");
			} else {
				return this.translate.instant("error.systemError");
			}
		}
		// その他エラー
		else {
			return this.translate.instant("error.systemError");
		}
	}

	showError(error): string {
		return this.translate.instant("error.systemError");
	}

	showBackEndError(error: Error, opr?: "insert" | "update" | "delete" | null) {
		//MessageServiceがDIできていない場合、Injectorより手動で取得する。
		if (!this.messageService) {
			this.messageService = this.injector.get(MessageService);
		}
		if (!this.loadingService) {
			this.loadingService = this.injector.get(LoadingManageService);
		}
		this.loadingService.hideLoading();

		this.messageService
			.open(
				this.translate.instant("error.error"),
				this.translate.instant(this.chkError(error, opr)),
				0,
				4
			)
			.take(1)
			.subscribe(x => {
				console.error(error);
			});
	}

	showErrorDialog(error?: String) {
		//MessageServiceがDIできていない場合、Injectorより手動で取得する。
		if (!this.messageService) {
			this.messageService = this.injector.get(MessageService);
		}
		if (!this.loadingService) {
			this.loadingService = this.injector.get(LoadingManageService);
		}
		this.loadingService.hideLoading();

		this.messageService
			.open(
				this.translate.instant("error.error"),
				this.translate.instant("error"),
				0,
				4
			)
			.take(1)
			.subscribe(x => {
				console.error(error);
			});
	}

	showWarningDialog(message: string = "") {
		if (!this.messageService) {
			this.messageService = this.injector.get(MessageService);
		}
		if (!this.loadingService) {
			this.loadingService = this.injector.get(LoadingManageService);
		}
		this.loadingService.hideLoading();
		var messageTitle = this.translate.instant('collaboFramework.collaboDialogTitle.warning');
		this.messageService.open(
			messageTitle,
			message,
			MessageDialog.DialogType.Ok,
			MessageDialog.IconType.Warning // INFO
		);
	}
}

export const ErrorCodeMess = {
    "E06" : "error.registerd",
    "E07" : "error.cannot_changed",
}