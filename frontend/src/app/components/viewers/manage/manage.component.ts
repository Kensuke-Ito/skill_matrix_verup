import { Component, OnInit, EventEmitter, Output, ViewChild, ElementRef } from "@angular/core";
import { ManageModule } from "@app/modules/manage/manage.module";
import { Mst } from "@app/data/mst";
import { UserService } from "@app/services/user.service";
import { DialogService, MessageService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { take } from "rxjs/operator/take";
import { Router } from "@angular/router";


import { LvManageComponent } from "@app/components/contents/manage/lv-manage/lv-manage.component";
import { SkillRegisterComponent } from "@app/components/contents/manage/skill-register/skill-register.component";
import { MstEvalComponent } from "@app/components/contents/manage/mst-eval/mst-eval.component";
import { MstEmpComponent } from "@app/components/contents/manage/mst-emp/mst-emp.component";
import { MstPartnerComponent } from "@app/components/contents/manage/mst-partner/mst-partner.component";
import { MstLocationComponent } from "@app/components/contents/manage/mst-loc/mst-loc.component";
import { MstColumnComponent } from "@app/components/contents/manage/mst-column/mst-column.component";
import { ImportExcelDialogComponent } from "@app/components/dialogs/importExcelDialog/importExcelDialog.component";
import { Globals } from "@app/globals";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ExportMasterService } from "@app/services/export-master.service";
import { ErrorService } from "@app/services/error.service";
import { saveDownloadFile } from "@cfw/datas/DownloadFile";
import { SkillRegisterGridData } from "@app/data/manage/skill-register/skill-register-grid-data.model";
import { ExportDataMaster } from "@app/data/export-master/export-master-data-model";
import { SkillRegisterSearchCondition } from "@app/data/manage/skill-register/skill-register-search-condition";
import { ExcelClientService } from '@app/components/exportExcelJS/excelClient/excelClient';



@Component({
	selector: "manage",
	templateUrl: "./manage.component.html",
	styleUrls: ["./manage.component.css"]
})
export class ManageComponent implements OnInit {
	@ViewChild("lvList") lvManage: LvManageComponent;
	@ViewChild("skillRegisterList") skillRegister: SkillRegisterComponent;
	@ViewChild("mstEvalList") mstEvalComponent: MstEvalComponent;
	@ViewChild("mstEmpList") MstEmpComponent: MstEmpComponent;
	@ViewChild("mstPartnerList") MstPartnerComponent: MstPartnerComponent;
	@ViewChild("mstLocList") MstLocationComponent: MstLocationComponent;
	@ViewChild("mstColumnList") MstColumnComponent: MstColumnComponent;
	@ViewChild("a") aTag: ElementRef;
	

	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	searchCondition;

	isShow: boolean = false;
	exportDataMaster: ExportDataMaster;

	/** 権限ごとのタブ表示 */
	tabAuth = {
		authManage: false,
		authManageSkill: false,
		authManageLevel: false,
		authManageEval: false,
		authManageSyain: false,
		authManagePartner: false,
		authManageLocation: false,
		authManageColumn: false,
		
	};

	/** タブのモード 0:ベンダー検索 1:DATA */
	tabMode: number = 0;

	constructor(
		private userService: UserService,
		private messageService: MessageService,
		private router: Router,
		private translateService: TranslateService,
		private dialogService: DialogService,
		public 	globals: Globals,
		private loadingService: LoadingManageService,
		private exportMasterService :ExportMasterService,
		private errorService: ErrorService,
		private excelClientService : ExcelClientService

	) {}

	ngOnInit() {
		this.setTabAuth();
		if (!this.tabAuth.authManage) {
			this.messageService
				.open(
					this.translateService.instant("error.error"),
					this.translateService.instant("error.authorityError"),
					0,
					4
				)
				.take(1)
				.subscribe(x => {
					this.router.navigate(["/index"]);
				});
		}

	}

	/**
	 * 権限によってタブ表示を設定
	 */
	private setTabAuth() {
		this.tabAuth = {
			authManage: this.userService.isAuth("authManage"),
	
			authManageSkill: this.userService.isAuth("authManageSkill"),
			authManageLevel: this.userService.isAuth("authManageLevel"),
			authManageEval: this.userService.isAuth("authManageEval"),
			authManageSyain: this.userService.isAuth("authManageSyain"),
			authManagePartner: this.userService.isAuth("authManagePartner"),
			authManageLocation: this.userService.isAuth("authManageLocation"),
			authManageColumn: this.userService.isAuth("authManageColumn"),
		};
	}

	/** タブのモード 変更*/
	onSelectTab(tabmd: number) {
		this.tabMode = tabmd;
		if(this.tabMode != this.globals.parentMasterId){
			this.globals.requiredExport = false;
			this.globals.requiredImport = false;
		}
		this.globals.parentMasterId = tabmd;
		this.onSetSelectTab.emit(tabmd);
	
		//this.updateClmDef();
	}
	
	importExcel(){
		const importCompRef = this.dialogService.Instantiate(ImportExcelDialogComponent);
		const importDialog = importCompRef.instance as ImportExcelDialogComponent;
		const exportComponent = importDialog.open();
	}

	async exportExcel(){
		this.excelClientService.exportSubject.next(this.globals.parentMasterId);
		return;

		// this.loadingService.showLoading();
		// let objFunc = this.getExportFuncName();
		// let x = await 
		// this.exportMasterService[objFunc.funcName](this.searchCondition)
		// this.loadingService.hideLoading();
		// if(x.errorCode == null){
		// 	saveDownloadFile(this.aTag, x.fileElement, objFunc.fileName +'.xlsx');
			
		// }else{
		// 	this.errorService.showBackEndError(x.errorCode);
		// }
	}

	getExportFuncName(){
		switch(this.globals.parentMasterId){
			case 0:
				return {funcName : "exportDataSkill" , fileName : this.translateService.instant("manage.tabs.skillRegister")};
			case 1:
				return {funcName : "exportDataLevel" , fileName : this.translateService.instant("manage.tabs.lvManage")};
			case 2:
				return {funcName : "exportDataEval" , fileName : this.translateService.instant("manage.tabs.evaluator")};
			case 3:
				return {funcName : "exportDataEmp" , fileName : this.translateService.instant("manage.tabs.employee")};
			case 4:
				return {funcName : "exportDataPartner", fileName : this.translateService.instant("manage.tabs.partner")};
			case 5:
				return {funcName : "exportDataLoc", fileName : this.translateService.instant("manage.tabs.location")};
			case 6:
				return {funcName : "exportDataColumn", fileName : this.translateService.instant("manage.tabs.column")};;
		}
	}
}
