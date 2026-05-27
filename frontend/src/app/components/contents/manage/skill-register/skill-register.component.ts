
import {takeUntil, finalize, take} from 'rxjs/operators';
import {
	Component,
	OnInit,
	Input,
	Output,
	EventEmitter,
	ViewChild,
} from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { CollaboGridComponent,SelectDialogCore } from "@cfw/ui";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";
import { Subscription, Subject } from "rxjs";
import { Mst } from "@app/data/mst";
import * as moment from "moment";
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { SkillRegisterSearchCondition } from "@app/data/manage/skill-register/skill-register-search-condition";
import { SkillRegisterService } from "@app/services/manage/skill-register.service";
import { SkillRegisterGridData } from "@app/data/manage/skill-register/skill-register-grid-data.model";
import { SkillRegisterDetailData } from "@app/data/manage/skill-register/skill-register-detail-data.model";
import { ManualManageDialogComponent } from "@app/components/dialogs/manual-manage/manual-manage.component";
import { BaseManageDialogComponent } from "@app/components/dialogs/base-manage/base-manage.component";
import { BaseManageService } from "@app/services/manage/base-manage.service";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import { SkillRegisterTemplate } from "@app/components/exportExcelJS/excelTemplate/skill-register-template";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";
import * as Excel from "exceljs";
import { ImportService } from "@app/services/import.service";
import { ExportMasterService } from "@app/services/export-master.service";
import { SkillImportData } from "@app/data/manage/skill-register/skill-register-import-data";
import { SkillRegisterExcelData } from "@app/data/manage/skill-register/skill-register-data-excel";
import { ManualExcelData } from "@app/data/manual-manage/manual-excel-data";
import { SkillTargetBusyoExcelData } from "@app/data/manage/skill-target-busyo/skill-target-busyo-excel-data";
import { ManualData } from "@app/components/dialogs/manual-manage/ManualData";
import { MstChild } from "@app/data/check-target/mst-child";
@Component({
	selector: "app-skill-register",
	templateUrl: "./skill-register.component.html",
	styleUrls: ["./skill-register.component.css"],
})
export class SkillRegisterComponent 
extends SelectDialogCore<any>
implements OnInit{
	@Input() TabMode: number;

	/** LCコンボボックスデータ */
	@Input() lcMst: Mst[] = [];
	@Input() lcMstEdit: Mst[] = [];
	/** 分類コンボボックスデータ */
	@Input() clsMst: Mst[] = [];
	/** 機種コンボボックスデータ */
	@Input() _modelMst: MstChild[] = [];
	@Input() modelMst: Mst[] = [];

	@Input() _modelMstEdit: MstChild[] = [];
	@Input() modelMstEdit: Mst[] = [];
	/** 作業コンボボックスデータ */
	@Input() workMst: Mst[] = [];
	/** 部位コンボボックスデータ */
	@Input() partsMst: Mst[] = [];
	/** 最新年度(期) */
	@Input() fiscalYear: string = "";

	@Output('listSkillData') listSkillData = new EventEmitter<any[]>();

	/* 検索結果データ */
	gridData: SkillRegisterGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	data: any;
	countSkill: any;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	skillList: any;
	modelMstClone : Mst[] = [];
	lcSetting : any = [];
	@Output()
	search: EventEmitter<SkillRegisterSearchCondition> = new EventEmitter<SkillRegisterSearchCondition>();

	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();

	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output()
	onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output()
	onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();

	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	translateSubscription: Subscription;

	private onDestroy$ = new Subject();

	constructor(
		private messageService: MessageService,
		private translateService: TranslateService,
		private userService: UserService,
		private router: Router,

		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private SkillRegisterService: SkillRegisterService,

		private dialogService: DialogService,
		private baseManageService: BaseManageService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private service: ImportService,
		private skillRegisterTemplate: SkillRegisterTemplate,
		private exportMasterService :ExportMasterService,
		private manualData : ManualData
	) {
		super()
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchSkill();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});

		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 0){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 0 && x.file){
				this.importExcel(x.file);
			}
		})
	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];

	/** 検索条件Data */
	searchCondition: SkillRegisterSearchCondition = {
		lc: "",
		cls: "",
		model: "",
		work: "",
		parts: "",
		skillRequired : 0,
	};
	backupCondition: SkillRegisterSearchCondition = {
		lc: "",
		cls: "",
		model: "",
		work: "",
		parts: "",
		skillRequired : 0,
	};

	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManageSkill")) {
			this.messageService
				.open(
					this.translateService.instant("error.error"),
					this.translateService.instant("error.authorityError"),
					0,
					4
				).pipe(
				take(1))
				.subscribe((x) => {
					this.router.navigate(["/index"]);
				});
		}

		this.frameId = 0;
		this.frameWidth = this.ratio[this.frameId];
	}

	ngAfterViewInit() {
		
		this.loadingService.showLoading();

		this.SkillRegisterService.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.lcMst = x.lcList;
					this.clsMst = x.classList;
					this._modelMst = x.modelList;
					this._modelMstEdit = x.modelList;
					this.modelMstClone = x.modelList;
					this.workMst = x.workList;
					this.partsMst = x.partsList;
					this.lcSetting = x.lcSettingList;
					this.fiscalYear = x.nowYear;
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	/** クリアボタン押下 */
	onClear() {
		this.resultGrid.setData([]);
		this.globals.requiredExport =  false;
		this.globals.requiredImport = false;
		this.gridData = [];
		this.canViewResult = false;

		this.searchCondition = {
			lc: "",
			cls: "",
			model: "",
			work: "",
			parts: "",
			skillRequired : 0,
		};

		this.EditedData = {
			sklCd: "",

			lc: "",
			cls: "",
			model: "",
			work: "",
			parts: "",

			skillNameJA: "",
			skillDetailJA: "",
			skillNameEN: "",
			skillDetailEN: "",
			skillNameZH: "",
			skillDetailZH: "",
			skillNameZW: "",
			skillDetailZW: "",

			dayEnable: "",
			odr: "",

			busyoNm: "",
			requiredFlg: 0,
		};
	}

	/** 検索 */
	async onSearchSkill(reloadList = null) {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.backupCondition = this.searchCondition;

		this.SkillRegisterService.getSkillRegisterData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x: SkillRegisterGridData = {
							lcCd: record.lcCd,
							lcNm: record.lcNm,
							/** 分類  */
							clsCd: record.clsCd,
							clsNm: record.clsNm,
							/** 機種 */
							mdlCd: record.mdlCd,
							mdlNm: record.mdlNm,
							/** 作業 */
							wrkCd: record.wrkCd,
							wrkNm: record.wrkNm,
							/** 部位 */
							ptCd: record.ptCd,
							ptNm: record.ptNm,
							/** スキル */
							sklCd: record.sklCd,
							sklNm: record.sklNm,
							sklDtl: record.sklDtl,

							odr: record.odr,
							dyEnable: moment(record.dyEnable).format(
								"YYYY/MM/DD"
							),

							mnlCnt: record.mnlCnt,
							busyoNm: record.busyoNm,
							requiredFlg: record.requiredFlg,


							skillNameJA: record.sklNmJa,
							skillDetailJA: record.sklDtlJa,
							skillNameEN: record.sklNmEn,
							skillDetailEN: record.sklDtlEn,
							skillNameZH: record.sklNmZh,
							skillDetailZH: record.sklDtlZh,
							skillNameZW: record.sklNmZw,
							skillDetailZW: record.sklDtlZw
						};
						return x;
					});
					this.listSkillData.emit(this.gridData);
					this.setGrid();				
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					console.log(error.name);
					if (!!error.name && error.name == "TimeoutError") {
						this.messageService
							.open(
								this.translateService.instant("error.error"),
								this.translateService.instant("message.E005"),
								0,
								4
							).pipe(
							take(1))
							.subscribe((x) => {
								console.error(error);
							});
					} else {
						this.errorService.showBackEndError(error);
					}
				}
			);
			
	}

	/** 再検索 */
	onReloadSearch() {
		this.loadingService.showLoading();

		const selectedRowData: SkillRegisterDetailData = this.EditedData;

		this.SkillRegisterService.getSkillRegisterData(this.backupCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x: SkillRegisterGridData = {
							lcCd: record.lcCd,
							lcNm: record.lcNm,
							/** 分類  */
							clsCd: record.clsCd,
							clsNm: record.clsNm,
							/** 機種 */
							mdlCd: record.mdlCd,
							mdlNm: record.mdlNm,
							/** 作業 */
							wrkCd: record.wrkCd,
							wrkNm: record.wrkNm,
							/** 部位 */
							ptCd: record.ptCd,
							ptNm: record.ptNm,
							/** スキル */
							sklCd: record.sklCd,
							sklNm: record.sklNm,
							sklDtl: record.sklDtl,

							odr: record.odr,
							dyEnable: moment(record.dyEnable).format(
								"YYYY/MM/DD"
							),

							mnlCnt: record.mnlCnt,
							busyoNm: record.busyoNm,
							requiredFlg: record.requiredFlg,
							
							skillNameJA: record.sklNmJa,
							skillDetailJA: record.sklDtlJa,
							skillNameEN: record.sklNmEn,
							skillDetailEN: record.sklDtlEn,
							skillNameZH: record.sklNmZh,
							skillDetailZH: record.sklDtlZh,
							skillNameZW: record.sklNmZw,
							skillDetailZW: record.sklDtlZw
						};
						return x;
					});

					this.resultGrid.setData(this.gridData);

					let foundSelectedRow: boolean = false;
					this.resultGrid.gridApi.forEachNode((node) => {
						if (node.data.sklCd == selectedRowData.sklCd) {
							node.setSelected(true);
							foundSelectedRow = true;
						}
					});

					if (!!foundSelectedRow) {
						this.resultGrid.gridApi.ensureNodeVisible((node) => {
							return node.data.sklCd == selectedRowData.sklCd;
						}, "middle");
					} else {
						if (this.gridData.length >= 1) {
							if (this.resultGrid.gridApi.getRowNode(0)) {
								this.resultGrid.gridApi
									.getRowNode(0)
									.setSelected(true);
							}
						} else {
							this.EditedData = {
								sklCd: "",

								lc: "",
								cls: "",
								model: "",
								work: "",
								parts: "",

								skillNameJA: "",
								skillDetailJA: "",
								skillNameEN: "",
								skillDetailEN: "",
								skillNameZH: "",
								skillDetailZH: "",
								skillNameZW: "",
								skillDetailZW: "",

								dayEnable: "",
								odr: "",

								busyoNm: "",
								requiredFlg: 0,
							};
						}
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					console.log(error.name);
					if (!!error.name && error.name == "TimeoutError") {
						this.messageService
							.open(
								this.translateService.instant("error.error"),
								this.translateService.instant("message.E005"),
								0,
								4
							).pipe(
							take(1))
							.subscribe((x) => {
								console.error(error);
							});
					} else {
						this.errorService.showBackEndError(error);
					}
				}
			);
	}

	/** 検索結果一覧 */
	resultData = [];

	/** Gridのcolumn設定 */
	resultColumnDefs = [
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.lcName"
			),
			field: "lcNm",
			tooltipField: "lcNm",
			width: 80,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.lcCode"
			),
			field: "lcCd",
			tooltipField: "lcCd",
			hide: true,
			width: 80,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.clsName"
			),
			field: "clsNm",
			tooltipField: "clsNm",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.clsCode"
			),
			field: "clsCd",
			tooltipField: "clsCd",
			hide: true,
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.modelName"
			),
			field: "mdlNm",
			tooltipField: "mdlNm",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.modelCode"
			),
			field: "mdlCd",
			tooltipField: "mdlCd",
			hide: true,
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.workName"
			),
			field: "wrkNm",
			tooltipField: "wrkNm",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.workCode"
			),
			field: "wrkCd",
			tooltipField: "wrkCd",
			hide: true,
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.partsName"
			),
			field: "ptNm",
			tooltipField: "ptNm",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.partsCode"
			),
			field: "ptCd",
			tooltipField: "ptCd",
			hide: true,
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.skillName"
			),
			field: "sklNm",
			tooltipField: "sklNm",
			width: 200,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.skillDetail"
			),
			field: "sklDtl",
			tooltipField: "sklDtl",
			width: 200,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.skillCode"
			),
			field: "sklCd",
			tooltipField: "sklCd",
			hide: true,
			width: 200,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.odr"
			),
			field: "odr",
			tooltipField: "odr",
			width: 80,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.enableDate"
			),
			field: "dyEnable",
			tooltipField: "dyEnable",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.manual"
			),
			field: "mnlCnt",
			tooltipField: "mnlCnt",
			width: 120,
		},
		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.flg"
			),
			field: "busyoNm",
			tooltipField: "busyoNm",
			width: 120,
		},

		{
			headerName: this.translateService.instant(
				"manage.skillRegister.resultgrid.skillRequired"
			),
			field: "requiredFlg",
			tooltipField: "requiredFlg",
			width: 80,
			cellRenderer: params => {
				let a = document.createElement('input')
				a.setAttribute('type', 'checkbox');     
				a.setAttribute('disabled', 'true');         
				if (params.value) {
					a.setAttribute('checked', 'true');
				}	
				a.addEventListener('change', ($event) => {
					params.data["requiredFlg"] = $event.target["checked"];
				})			
				return a;
			}
		},
		{
			headerName:"",
			field: "version",
			tooltipField: "version",
			hide: true,
			excelParams:{
					alwaysIsHide:true,
					startRow:2,
					colIndex:19,
					hidden : true,
					colWidth : 13,
					cellParams : {
				}
			}		
		},
	];

	/** Gridにデータを挿入 */
	setGrid() {
		this.resultGrid.setData(this.gridData);
		this.canViewResult = true;

		//先頭行を選択済にする
		if (this.resultGrid.gridApi) {
			//グリッド内見切れ回避
			//this.resultGrid.gridApi.sizeColumnsToFit();

			if (this.gridData.length >= 1) {
				if (this.resultGrid.gridApi.getRowNode(0)) {
					this.resultGrid.gridApi.getRowNode(0).setSelected(true);
				}
			} else {
				this.EditedData = {
					sklCd: "",

					lc: "",
					cls: "",
					model: "",
					work: "",
					parts: "",

					skillNameJA: "",
					skillDetailJA: "",
					skillNameEN: "",
					skillDetailEN: "",
					skillNameZH: "",
					skillDetailZH: "",
					skillNameZW: "",
					skillDetailZW: "",

					dayEnable: "",
					odr: "",

					busyoNm: "",
					requiredFlg: 0,
				};
			}
		}
	}

	/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData: SkillRegisterDetailData = {
		sklCd: "",

		lc: "",
		cls: "",
		model: "",
		work: "",
		parts: "",

		skillNameJA: "",
		skillDetailJA: "",
		skillNameEN: "",
		skillDetailEN: "",
		skillNameZH: "",
		skillDetailZH: "",
		skillNameZW: "",
		skillDetailZW: "",

		dayEnable: "",
		odr: "",

		busyoNm: "",
		requiredFlg:0,
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;

	/** Grid項目選択時 */
	onSelectedRow(selectRecord: SkillRegisterGridData) {
		this.manualData.registerManual = [];
		this.manualData.removeManual = [];
		this.loadingService.showLoading();

		this.SkillRegisterService.getSkillDetailData(selectRecord.sklCd).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.EditedData.sklCd = x.sklCd;

					this.EditedData.skillNameJA = x.sklNmJa;
					this.EditedData.skillDetailJA = x.sklDtlJa;
					this.EditedData.skillNameEN = x.sklNmEn;
					this.EditedData.skillDetailEN = x.sklDtlEn;
					this.EditedData.skillNameZH = x.sklNmZh;
					this.EditedData.skillDetailZH = x.sklDtlZh;
					this.EditedData.skillNameZW = x.sklNmZw;
					this.EditedData.skillDetailZW = x.sklDtlZw;

					//this.EditedData.dayEnable = x.dyEnable;
					this.EditedData.dayEnable = moment(x.dyEnable).toDate();
					this.EditedData.odr = x.odr;

					//グリッド側が持つデータも入れる
					this.EditedData.lc = selectRecord.lcCd;
					this.EditedData.cls = selectRecord.clsCd;
					this.EditedData.model = selectRecord.mdlCd;
					this.EditedData.work = selectRecord.wrkCd;
					this.EditedData.parts = selectRecord.ptCd;

					this.EditedData.busyoNm = selectRecord.busyoNm;
					
					if(selectRecord.requiredFlg === 1){
						document.getElementById("requiredFlg")["checked"] = true;
					}else{
						document.getElementById("requiredFlg")["checked"] = false;
					}
					this.EditedData.requiredFlg = selectRecord.requiredFlg;
					
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}


	CheckRequired(e){
		var required = document.getElementById('requiredFlg');
		// required.setAttribute('checked', 'true');
			var checkbox = e.target;
			if(checkbox["checked"]){
				this.EditedData.requiredFlg = 1;
			}
			else{
				this.EditedData.requiredFlg = 0;
			}
	}

	//言語別タブ操作
	onSelectLangTab(tabmd: number) {
		this.langTabMode = tabmd;
		this.onSetSelectTab.emit(tabmd);
		//this.updateClmDef();
	}

	onAdd() {
		this.loadingService.showLoading();
		this.SkillRegisterService.addSkill(this.EditedData).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchSkill();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "insert");
				}
			);
	}

	onUpdate() {

		this.loadingService.showLoading();

		this.SkillRegisterService.updateSkill(this.EditedData,	
											 this.data == null ? [] : this.data.regBaseCode,
											 this.data == null ? [] : this.data.rmvBaseCode,
											 this.manualData.registerManual == null ? [] : this.manualData.registerManual,
											 this.manualData.removeManual == null ? [] : this.manualData.removeManual).pipe(
			take(1),
			finalize(() => {
				this.data = null;
				this.loadingService.hideLoading();
				this.manualData.registerManual = [];
				this.manualData.removeManual = [];
			}),)
			.subscribe(
				(x) => {
					this.onSearchSkill();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "update");
				}
			);
			
	}

	// onUpdate() {
	// 	this.loadingService.showLoading();

	// 	this.SkillRegisterService.updateSkill(this.EditedData)
	// 		.take(1)
	// 		.finally(() => {
	// 			this.loadingService.hideLoading();
	// 		})
	// 		.subscribe(
	// 			(x) => {
	// 				this.onSearchSkill();
	// 			},
	// 			(error) => {
	// 				console.error(error);
	// 				this.loadingService.hideLoading();
	// 				this.errorService.showBackEndError(error, "update");
	// 			}
	// 		);

	// 			//this.loadingService.showLoading();
	// 			this.baseManageService
	// 				.saveBaseData(
						// this.data.skillCode,						
						// this.data.regBaseCode,
						// this.data.rmvBaseCode
	// 				)
	// 				.take(1)
	// 				.finally(() => {
	// 					this.loadingService.hideLoading();
	// 				})
	// 				.subscribe(
	// 					(x) => {
	// 						this.messageService
	// 							.open(
	// 								this.translateService.instant(
	// 									"dialogs.baseManage.title"
	// 								),
	// 								this.translateService.instant("message.I006"),
	// 								0,
	// 								1
	// 							)
	// 							.take(1)
	// 							.subscribe((v) => {
	// 								this.onOK();									
	// 							});
	// 					},
						
	// 					(error) => {
	// 						console.error(error);
	// 						this.loadingService.hideLoading();
	// 						this.errorService.showBackEndError(error);
	// 					}
	// 				);
	// }

	onDelete() {
		this.loadingService.showLoading();

		this.SkillRegisterService.deleteSkill(this.EditedData).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchSkill();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "delete");
				}
			);
	}

	/** マニュアルボタン押下 */
	onCallManageManual(sklnm: string, lang: string) {
		const dialogRef = this.dialogService.Instantiate(
			ManualManageDialogComponent
		);
		const manualManageDialog = dialogRef.instance as ManualManageDialogComponent;
		manualManageDialog.setDialogParams(
			true,
			Number(this.EditedData.sklCd),
			sklnm,
			lang
		);
		const dialog = manualManageDialog.open();
		manualManageDialog.onEmitClose.pipe(
			takeUntil(this.onDestroy$),
			take(1),)
			.subscribe((v) => {
				this.onReloadSearch();
			});
	}

	/** フラグボタン押下 */
	onCallSettingTargetBusyo() {
		const dialogRef = this.dialogService.Instantiate(
			BaseManageDialogComponent
		);
		
		const baseManageDialog = dialogRef.instance as BaseManageDialogComponent;
		baseManageDialog.setDialogParams(Number(this.EditedData.sklCd));
		const dialog = baseManageDialog.open();
		baseManageDialog.selected.pipe(
			takeUntil(this.onDestroy$),
			take(1),) 
			.subscribe((v) => {
				this.data = baseManageDialog.GetOutputData();
				this.countSkill =  this.data.countSkill
				this.EditedData.busyoNm = "※" + this.data.countSkill;
				if(this.countSkill == 1) {
					this.EditedData.busyoNm = this.data.busyoNm
				}
				// this.onReloadSearch();
			});			
	}

	/** 来期スキル作成ボタン押下 */
	onCreateNextYear() {
		this.messageService
			.open(
				this.translateService.instant(
					"manage.skillRegister.skillRegister"
				),
				this.translateService.instant("message.Q001", {
					currentYear: this.fiscalYear,
					nentYear: this.fiscalYear + 1,
				}),
				1,
				3
			).pipe(
			take(1))
			.subscribe((x) => {
				if (x == 0) {
					this.CreateNextYear();
				} else {
				}
			});
	}

	/** 来期スキル作成　処理開始後 */
	CreateNextYear() {
		this.loadingService.showLoading();
		this.SkillRegisterService
			//来年の年度を引数とする
			.CreateNextYear(this.fiscalYear + 1).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onClear();

					this.loadingService.showLoading();

					this.SkillRegisterService.getCondition().pipe(
						take(1),
						finalize(() => {
							this.loadingService.hideLoading();
						}),)
						.subscribe(
							(x) => {
								this.lcMst = x.lcList;
								this.clsMst = x.classList;
								this.modelMst = x.modelList;
								this.modelMstClone = x.modelList;
								this.workMst = x.workList;
								this.partsMst = x.partsList;
								this.lcSetting = x.lcSettingList;
								this.fiscalYear = x.nowYear;

								this.messageService.open(
									this.translateService.instant(
										"manage.skillRegister.skillRegister"
									),
									this.translateService.instant(
										"message.I004",
										{
											currentYear: this.fiscalYear,
										}
									),
									0,
									1
								);
							},
							(error) => {
								console.error(error);
								this.loadingService.hideLoading();
								this.errorService.showBackEndError(error);
							}
						);
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	/* 整数のみの制約	*/
	isInteger(param: string) {
		let num: number = Number(param);
		return Number.isInteger(num);
	}

	/* 自然数のみの制約	*/
	isNaturalNumber(param: string) {
		let num: number = Number(param);
		return Number.isInteger(num) && num >= 0;
	}

	/* YYYY/MM/DD形式の制約	*/
	isDateFormat(param: string | Date) {
		if (param == "" || param == null || param == undefined) {
			return true;
		}
		let dayParam: moment.Moment = moment(param, "YYYY/MM/DD"); //.format("YYYY/MM/DD"),
		//console.log(dayParam);
		//console.log(dayParam.format());
		return dayParam.format() != "Invalid date";
	}

	// importExcel(){
	// 	const importCompRef = this.dialogService.Instantiate(ImportExcelDialogComponent);
	// 	const importDialog = importCompRef.instance as ImportExcelDialogComponent;
	// 	const exportComponent = importDialog.open();
	// }

	ChangeCheckbox(event){
		const isChecked = event.currentTarget.checked;
		if(isChecked){
			this.searchCondition.skillRequired = 1;
		}else{
			this.searchCondition.skillRequired = 0;
		}
	}


	async exportExcel(){
		this.loadingService.showLoading();
		let fileName = this.translateService.instant("manage.tabs.skillRegister") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet,this.skillRegisterTemplate.SkillParentTemplate);
		this.setColWidth(worksheet);
		await this.processExportExcel(worksheet);
		await this.excelClientService.writeAgGridToSheet(this.resultGrid,worksheet,true)
		this.excelClientService.saveWorkbook(workbook,fileName);
		this.loadingService.hideLoading();
		
	}
	async processExportExcel(sheet){
		let skillCodeList = [];
		for(let i = 0 ; i < this.gridData.length ;i++){
			skillCodeList.push(
				this.gridData[i].sklCd
			);
		}
		let request = await this.exportMasterService.exportDataSkill(
			skillCodeList
		)
		this.skillList = request.dataList;
		this.writeDataToExcel(sheet)
	}

	writeDataToExcel(worksheet){
		let startRow = 2;
		for(let i = 0 ; i < this.gridData.length; i++){
			let startColumn = 1;
			while(startColumn < 18){
				// column SkillCode
				const row = worksheet.getRow(startRow);
				row.getCell(startColumn).value = this.gridData[i].sklCd;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				// column L/C
				row.getCell(startColumn).value = this.gridData[i].lcNm;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				// column Class
				row.getCell(startColumn).value = this.gridData[i].clsNm;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//column Model
				row.getCell(startColumn).value = this.gridData[i].mdlNm;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//column work
				row.getCell(startColumn).value = this.gridData[i].wrkNm;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//column Part
				row.getCell(startColumn).value = this.gridData[i].ptNm;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Display Order
				row.getCell(startColumn).value = this.gridData[i].odr;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Date
				row.getCell(startColumn).value = this.gridData[i].dyEnable;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//skill Required
				row.getCell(startColumn).value = this.gridData[i].requiredFlg;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Name JA
				row.getCell(startColumn).value = this.gridData[i].skillNameJA;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Detail Name JA
				row.getCell(startColumn).value = this.gridData[i].skillDetailJA;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Name EN
				row.getCell(startColumn).value = this.gridData[i].skillNameEN;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Detail Name EN
				row.getCell(startColumn).value = this.gridData[i].skillDetailEN;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				// Name ZH
				row.getCell(startColumn).value = this.gridData[i].skillNameZH;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//Detail Name ZH
				row.getCell(startColumn).value = this.gridData[i].skillDetailZH;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;


				//Name ZW
				row.getCell(startColumn).value = this.gridData[i].skillNameZW;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;


				//Detail Name ZW
				row.getCell(startColumn).value = this.gridData[i].skillDetailZW;	
				this.setStyleCell(row.getCell(startColumn))
				startColumn++;

				//ActionFLag
				row.getCell(startColumn).value = 2;
				this.setStyleCell(row.getCell(startColumn))
				
				// this.createHeader(startRow,worksheet);
				startColumn++;
								
			}
			startRow++;
			// startRow = this.writeDataForManualAndBusyo(worksheet,startRow + 1,this.gridData[i].sklCd);
		}
	}

	writeDataForManualAndBusyo(worksheet, row,sklCd){
		let startRowManual = row
		let startRowBusyo = row
		const obj = this.skillList.filter((res)=>{
			return res.skillCode == sklCd;
		});
		
		let countSize = obj[0].manualLists.length >=  obj[0].busyoLists.length ? obj[0].manualLists.length : obj[0].busyoLists.length
		let rowEnd = countSize + row;
		if(obj[0].manualLists.length == 0 && obj[0].busyoLists.length == 0){
			this.createEmptyRow(worksheet, row);
			rowEnd++;
		}
		else{
			for(let k = row ; k < countSize + row; k++){
				let startColumn = 19;
				const row = worksheet.getRow(k);
				while(startColumn <= 26){
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
				}		
			}
			
			for(let i = 0; i <  obj[0].manualLists.length; i++){
				let startColumnManual = 19
				const row = worksheet.getRow(startRowManual);
				while(startColumnManual <= 23){
					//manual number
					row.getCell(startColumnManual).value = obj[0].manualLists[i].manualSeq;	
					this.setStyleCell(row.getCell(startColumnManual))
					startColumnManual++;
	
					//manual name
					row.getCell(startColumnManual).value = obj[0].manualLists[i].manualName;	
					this.setStyleCell(row.getCell(startColumnManual))
					startColumnManual++;
	
					//manual url
					row.getCell(startColumnManual).value = obj[0].manualLists[i].manualUrl;	
					this.setStyleCell(row.getCell(startColumnManual))
					startColumnManual++;
	
					//lang
					row.getCell(startColumnManual).value = obj[0].manualLists[i].lang;	
					this.setStyleCell(row.getCell(startColumnManual))
					startColumnManual++;
	
					//ActionFlag
					row.getCell(startColumnManual).value = 2;	
					this.setStyleCell(row.getCell(startColumnManual))
					startColumnManual++;
				}		
				startRowManual++;				
			}
			
			for(let j = 0; j < obj[0].busyoLists.length; j++){
				let  startColumnBusyo = 24
				const row = worksheet.getRow(startRowBusyo);
				while(startColumnBusyo <= 26){
					// Id
					row.getCell(startColumnBusyo).value =  obj[0].busyoLists[j].busyoCode;	
					this.setStyleCell(row.getCell(startColumnBusyo))
					startColumnBusyo++;
	
					// Busyo
					row.getCell(startColumnBusyo).value =  obj[0].busyoLists[j].busyoName;	
					this.setStyleCell(row.getCell(startColumnBusyo))
					startColumnBusyo++;
	
					// Action Flag
					row.getCell(startColumnBusyo).value = 2;	
					this.setStyleCell(row.getCell(startColumnBusyo))
					startColumnBusyo++;
				}
				startRowBusyo++;
			}			
		}
		this.setBorderEndSheet(worksheet,rowEnd);
		return rowEnd;
	}

	createEmptyRow(worksheet, rowIndex){
		let startRowEmpty = 19;
		while(startRowEmpty <= 26){		
				const row = worksheet.getRow(rowIndex);		
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				//manual name
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				//manual url
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				//lang
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				//ActionFlag
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				// Id
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				// Busyo
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;

				// Action Flag
				this.setStyleCell(row.getCell(startRowEmpty))
				startRowEmpty++;
		}
	}

	setBorderEndSheet(worksheet, rowIndex){
		const row = worksheet.getRow(rowIndex);
		let start = 1;
		while(start <= 18){
			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;
			
			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;

			row.getCell(start).border = ExcelConst.borderEnd
			start++;
		}
	}



	createHeader(rowindex, sheet){
		const row = sheet.getRow(rowindex);
		//Manual number
		row.getCell(19).value = this.translateService.instant("exportExcel.skillRegister.manualNumber")
		this.setStyleHeader(row.getCell(19),true)
		// manual name 
		row.getCell(20).value = this.translateService.instant("exportExcel.skillRegister.manualName")
		this.setStyleHeader(row.getCell(20),false)

		// manual URL 
		row.getCell(21).value = this.translateService.instant("exportExcel.skillRegister.url")
		this.setStyleHeader(row.getCell(21),false)

		// Lang
		row.getCell(22).value =this.translateService.instant("exportExcel.skillRegister.lang")
		this.setStyleHeader(row.getCell(22),false)


		//ActionFlag
		row.getCell(23).value = this.translateService.instant("exportExcel.skillRegister.actionFlg")
		this.setStyleHeader(row.getCell(23),false)

		//Id
		row.getCell(24).value = this.translateService.instant("exportExcel.skillRegister.id")
		this.setStyleHeader(row.getCell(24),true)

		//Busyo
		row.getCell(25).value = this.translateService.instant("exportExcel.skillRegister.busyo")
		this.setStyleHeader(row.getCell(25),false)

		//Busyo
		row.getCell(26).value = this.translateService.instant("exportExcel.skillRegister.actionFlg")
		this.setStyleHeader(row.getCell(26),false)

	}

	setStyleHeader(cell, sequence){
		if(sequence == true){
			cell.fill = ExcelConst.sequencebackground;
		}else{
			cell.fill = ExcelConst.greenbackground;
		}
		cell.font = ExcelConst.fontMerioBold
		cell.border = ExcelConst.borderThinBlack,
		cell.alignment = ExcelConst.alignMiddleCenter

	}
	setStyleCell(cell){
		cell.border = {
			top: {style:'thin', color: {argb:'000000'}},
			left: {style:'thin', color: {argb:'000000'}},
			bottom: {style:'thin', color: {argb:'000000'}},
			right: {style:'thin', color: {argb:'000000'}}
		};
	}

	setColWidth(worksheet){
		worksheet.getColumn(1).width = 20;
		worksheet.getColumn(2).width = 25;
		worksheet.getColumn(3).width = 25;
		worksheet.getColumn(4).width = 25;
		worksheet.getColumn(5).width = 25;
		worksheet.getColumn(6).width = 25;
		worksheet.getColumn(7).width = 10;
		worksheet.getColumn(8).width = 15;
		worksheet.getColumn(9).width = 10;
		worksheet.getColumn(10).width = 25;
		worksheet.getColumn(11).width = 25;
		worksheet.getColumn(12).width = 25;
		worksheet.getColumn(13).width = 25;
		worksheet.getColumn(14).width = 25;
		worksheet.getColumn(15).width = 25;
		worksheet.getColumn(16).width = 25;
		worksheet.getColumn(17).width = 25;
		worksheet.getColumn(18).width = 15;
		// worksheet.getColumn(19).width = 15;
		// worksheet.getColumn(20).width = 25;
		// worksheet.getColumn(21).width = 25;
		// worksheet.getColumn(22).width = 10;
		// worksheet.getColumn(23).width = 15;
		// worksheet.getColumn(24).width = 10;
		// worksheet.getColumn(25).width = 25;
		// worksheet.getColumn(26).width = 15;
	}

	async importExcel(file){
		const workbook = new Excel.Workbook();
				let dataImport: SkillImportData[] = [];
				//let dataImport = [];
				const arryBuffer = new Response(file).arrayBuffer();
				arryBuffer.then((data)=> {
					workbook.xlsx.load(data)
					.then(()=> {
						const worksheet = workbook.getWorksheet(1);
						if(worksheet == undefined){
							this.messageService
								.open(
									this.translateService.instant(
										"error.error"
									),
									this.translateService.instant(
										"message.K007"
									),
									0,
									4
								)
							return
						}
						let c = worksheet.rowCount || 1
						const version = worksheet.getCell('S1').value;
						if(version == null || version != this.globals.versionMaster01){
							this.messageService
								.open(
									this.translateService.instant(
										"error.error"
									),
									this.translateService.instant(
										"message.K007"
									),
									0,
									4
								)
						}
						else{
							for(let i = 2; i <= c; i++){
								let manualList: ManualExcelData[] = [];
								let busyoLists: SkillTargetBusyoExcelData[] = [];
								const row = worksheet.getRow(i);
								let cellValue = this.getCellValue(19, row,false)
								// if(cellValue == 'マニュアル番号' || cellValue == 'Manual Number' || cellValue == '手动编号' || cellValue == '手動編號'){
								// 	const skill : SkillRegisterExcelData = {
								// 		sklCd: this.getCellValue(1, row, false),
								// 		lcNm: this.getCellValue(2, row, false),
								// 		clsNm: this.getCellValue(3, row, false),
								// 		mdlNm: this.getCellValue(4, row, false),
								// 		wrkNm: this.getCellValue(5, row, false),
								// 		ptNm: this.getCellValue(6, row, false),
								// 		odr: this.getCellValue(7, row, false),
								// 		dyEnable: this.getCellValue(8,row, false),
								// 		requiredFlg: this.getCellValue(9, row, false),
								// 		skillNameJA: this.getCellValue(10, row, false),
								// 		skillDetailJA: this.getCellValue(11, row, false),
								// 		skillNameEN: this.getCellValue(12, row, false),
								// 		skillDetailEN: this.getCellValue(13, row, false),
								// 		skillNameZH: this.getCellValue(14, row, false),
								// 		skillDetailZH: this.getCellValue(15, row, false),
								// 		skillNameZW: this.getCellValue(16, row, false),
								// 		skillDetailZW: this.getCellValue(17, row, false),
								// 		actionFlag: this.getCellValue(18, row, false)										
								// 	}			
									
								// 	for(let j = i + 1; j <= c ; j++){
								// 		const rowChild = worksheet.getRow(j);
								// 		let valueCheck = this.getCellValue(19, rowChild,false)
								// 		if(valueCheck == 'マニュアル番号' || cellValue == 'Manual Number' || cellValue == '手动编号' || cellValue == '手動編號'){
								// 			break;
								// 		}else{
								// 			const manual: ManualExcelData  = {
								// 				manualSeq: this.getCellValue(19, rowChild,false),
								// 				manualName: this.getCellValue(20, rowChild,false),
								// 				manualUrl: this.getCellValue(21, rowChild, false),
								// 				lang: this.getCellValue(22, rowChild, false),
								// 				actionFlag: this.getCellValue(23,rowChild, false)
								// 			}
								// 			const busyo: SkillTargetBusyoExcelData = {
								// 				id: this.getCellValue(24, rowChild,false),
								// 				busyoName: this.getCellValue(25,rowChild, false),
								// 				actionFlag: this.getCellValue(26,rowChild, false)
								// 			}
								// 			manualList.push(manual)
								// 			busyoLists.push(busyo)
								// 		}
								// 	}
								// 	const objectSkill = new SkillImportData(skill, manualList, busyoLists)
								// 	dataImport.push(objectSkill)
								// 	continue;
								// }																								
							// let dataImportFilter: SkillImportData[] = [];
							// dataImportFilter = dataImport.filter(x =>{
							// 	x.
							// })
							const skill : SkillRegisterExcelData = {
								sklCd: this.getCellValue(1, row, false),
								lcNm: this.getCellValue(2, row, false),
								clsNm: this.getCellValue(3, row, false),
								mdlNm: this.getCellValue(4, row, false),
								wrkNm: this.getCellValue(5, row, false),
								ptNm: this.getCellValue(6, row, false),
								odr: this.getCellValue(7, row, false),
								dyEnable: this.getCellValue(8,row, false),
								requiredFlg: this.getCellValue(9, row, false),
								skillNameJA: this.getCellValue(10, row, false),
								skillDetailJA: this.getCellValue(11, row, false),
								skillNameEN: this.getCellValue(12, row, false),
								skillDetailEN: this.getCellValue(13, row, false),
								skillNameZH: this.getCellValue(14, row, false),
								skillDetailZH: this.getCellValue(15, row, false),
								skillNameZW: this.getCellValue(16, row, false),
								skillDetailZW: this.getCellValue(17, row, false),
								actionFlag: this.getCellValue(18, row, false)										
							}			
							const objectSkill = new SkillImportData(skill, manualList, busyoLists)
									dataImport.push(objectSkill)
									continue;
						}
							this.processImportExcel(dataImport)
						}
						
					});
				});
	}

	getCellValue(columnIndex, row,isDate){
		let cellValue;
		if (row.getCell(columnIndex).value == null){
			cellValue = "";
		} else {
			if (typeof (row.getCell(columnIndex).value) === 'object'){
				cellValue = row.getCell(columnIndex).value.text;
				
			} else {
				cellValue = row.getCell(columnIndex).value.toString();
			}
		}
		if(isDate == true){
			cellValue = moment(cellValue).format('YYYYMMDD')
		}
		return cellValue

	}

	processImportExcel(dataImport){
		this.service.importExcelSkillMaster(dataImport).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
						const importCompRef = this.dialogService.Instantiate(ResultImportDialogComponent);
						const importDialog = importCompRef.instance as ResultImportDialogComponent
						const exportComponent = importDialog.open(x.data);
						// this.hide();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
				}
			);
	}

	ngOnDestroy(){
		if(this.exportSubcribe) this.exportSubcribe.unsubscribe();
		if(this.importSubcribe) this.importSubcribe.unsubscribe();
		if(this.reloadAfterImport) this.reloadAfterImport.unsubscribe();
		this.onDestroy$.next();
		if (!!this.translateSubscription) {
			this.translateSubscription.unsubscribe();
		}
	}

	getModelList(){
		if(this.searchCondition.lc == null || this.searchCondition.lc == ""){
			this.modelMst = JSON.parse(JSON.stringify(this.modelMstClone));
		}else{
			if(this.lcSetting == null || this.lcSetting.length == 0){
				this.modelMst = [];
			}else{
				let lcSetting = this.lcSetting.filter(x=>{
					return x.lcCd == this.searchCondition.lc;
				});
				if(lcSetting == null || lcSetting.length == 0){
					this.modelMst = []
				}else{
					this.modelMst = this.modelMstClone.filter(x=>{return lcSetting.map((x : any)=>""+x.mdlCd).filter((v, i, a) => a.indexOf(v) === i).indexOf(x.id) > -1});
				}
			}
			
		}
	}

	onChangeLinkedCond(){
		this.loadingService.showLoading();
		if(!!this.searchCondition.lc) {
			this.modelMst = this._modelMst.filter(r  =>
				r.parent == this.searchCondition.lc
			);
		}
		else {
			this.modelMst = this._modelMst.map(r =>{
								let x = new Mst();
								x.id = r.id;
								x.name = r.name
								return x;
							}).filter((item, index, self) =>
								self.findIndex(_item =>
									_item.id === item.id
								) === index
							);
		}
		this.loadingService.hideLoading();
	}

	onChangeLinkedCondEdit(){
		this.loadingService.showLoading();
		if(!!this.EditedData.lc) {
			this.modelMstEdit = this._modelMstEdit.filter(r  =>
				r.parent == this.EditedData.lc
			);
		}
		else {
			this.modelMstEdit = this._modelMstEdit.map(r =>{
								let x = new Mst();
								x.id = r.id;
								x.name = r.name
								return x;
							}).filter((item, index, self) =>
								self.findIndex(_item =>
									_item.id === item.id
								) === index
							);
		}
		this.loadingService.hideLoading();
	}
}
