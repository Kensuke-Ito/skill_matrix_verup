
import {finalize, take} from 'rxjs/operators';
import {
	Component,
	OnInit,
	Input,
	Output,
	EventEmitter,
	ViewChild,
	OnDestroy
} from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { CollaboGridComponent, DialogCore } from "@cfw/ui";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";
import { ColDef } from "ag-grid";
import { Subscription ,  interval } from "rxjs";
import { Mst } from "@app/data/mst";
import * as moment from 'moment';
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { LvManageSearchCondition } from "@app/data/manage/lv-manage/lv-manage-search-condition";
import { LvManageService } from "@app/services/manage/lv-manage.service";
import { LvManageGridData } from "@app/data/manage/lv-manage/lv-manage-grid-data.model";
import { LvManageDetailData } from "@app/data/manage/lv-manage/lv-manage-detail-data.model";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import { LvManageTemplate } from "@app/components/exportExcelJS/excelTemplate/lv-manage-template";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import * as Excel from "exceljs";
import { ImportService } from "@app/services/import.service";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";
import { MstChild } from "@app/data/check-target/mst-child";


@Component({
	selector: "app-lv-manage",
	templateUrl: "./lv-manage.component.html",
	styleUrls: ["./lv-manage.component.css"]
})
export class LvManageComponent extends DialogCore implements OnInit, OnDestroy {
	@Input() TabMode: number;

	/** 機種コンボボックスデータ */
	@Input() modelMst: Mst[] = [];
	@Input() _modelMst: MstChild[] = [];
	/** 作業コンボボックスデータ */
	@Input() workMst: Mst[] = [];
	
	/* 検索結果データ */
	gridData: LvManageGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	
	
	@Output() search: EventEmitter<LvManageSearchCondition> = new EventEmitter<LvManageSearchCondition>();

	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();

	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listLv') listLv = new EventEmitter<any[]>();
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	translateSubscription: Subscription;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	constructor(
		private translate: TranslateService,
		private messageService: MessageService,
		private translateService: TranslateService,
		private userService: UserService,
		private router: Router,
		
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private LvManageService: LvManageService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private lvManageTemplate: LvManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchLv();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 1){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 1 && x.file){
				this.importExcel(x.file);
			}
		})
	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];


	/** 検索条件Data */
	searchCondition: LvManageSearchCondition = {
		model: "",
		work: "",
	};

	ngOnChanges(){
		// this.modelMst = this._modelMst.map(r =>{
		// 	let x = new Mst();
		// 	x.id = r.id;
		// 	x.name = r.name
		// 	return x;
		// }).filter((item, index, self) =>
		// 	self.findIndex(_item =>
		// 		_item.id === item.id
		// 	) === index
		// );
	}

	/** 初期化処理 */
	ngOnInit() {
	
		if (!this.userService.isAuth("authManageLevel")) {
			this.messageService
				.open(
					this.translateService.instant("error.error"),
					this.translateService.instant("error.authorityError"),
					0,
					4
				).pipe(
				take(1))
				.subscribe(x => {
					this.router.navigate(["/index"]);
				});
		}

		this.frameId = 0;
		this.frameWidth = this.ratio[this.frameId];
	}


	ngAfterViewInit() {
		this.loadingService.showLoading();

		this.LvManageService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this._modelMst = x.modelList;
					this.workMst = x.workList;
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
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);	

				
			console.log(this.modelMst)
	}

	/** クリアボタン押下 */
	onClear() {
		this.globals.requiredExport =  false;
		this.globals.requiredImport = false;
		this.resultGrid.setData([]);
		this.gridData = [];
		this.canViewResult = false;
		
		this.searchCondition = {
			model: "",
			work: "",
		};

		this.EditedData = {
			lvCd:"",
			model : "",
			work : "",
			lv : "",
			requireCount : "",
		};
	}


	/** 検索 */
	onSearchLv() {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.LvManageService
			.getLvManageData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x :LvManageGridData = {
							/** 機種 */
							mdlCd: record.modelCode,
							mdlNm: record.modelName,
							/** 作業 */
							wrkCd: record.workCode,
							wrkNm: record.workName,
							/** スキル */
							lvCd: record.levelSeqNo,
							lv: record.levelValue,
							/** 必要達成数 */
							requireCount: record.requestNumber,

							dyupd: moment(record.updateDay,"YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.updateUserName,

						}
						return x;
						});;
					this.setGrid();
					this.listLv.emit(this.gridData);
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
				
			);
	}

	/** 検索結果一覧 */
	resultData = [];

	/** Gridのcolumn設定 */
	resultColumnDefs = [	
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.levelCode"),
			field: "lvCd",
			tooltipField: "lvCd",
			hide:true,
			width: 100,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex:1,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.modelName"),
			field: "mdlNm",
			tooltipField: "mdlNm",
			width: 200,
			excelParams:{
				startRow:2,
				colIndex:2,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.modelCode"),
			field: "mdlCd",
			tooltipField: "mdlCd",
			hide:true,
			width: 100,
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.workName"),
			field: "wrkNm",
			tooltipField: "wrkNm",
			width: 200,
			excelParams:{
				startRow:2,
				colIndex:3,
				colWidth : 13,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.workCode"),
			field: "wrkCd",
			tooltipField: "wrkCd",
			hide:true,
			width: 100,
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.level"),
			field: "lv",
			tooltipField: "lv",
			minWidth:80,
			width: 80,
			excelParams:{
				startRow:2,
				colIndex:4,
				colWidth : 13,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},

		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.requireCount"),
			field: "requireCount",
			tooltipField: "requireCount",
			minWidth:120,
			width: 120,
			excelParams:{
				startRow:2,
				colIndex:5,
				colWidth : 13,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.dyupd"),
			field: "dyupd",
			tooltipField: "dyupd",
			minWidth:100,
			width: 100,
		},
		{
			headerName: this.translate.instant("manage.lvManage.resultgrid.usrupd"),
			field: "usrupd",
			tooltipField: "usrupd",
			width: 200,
		},
		{
			headerName:"",
			field: "actionFlag",
			tooltipField: "actionFlag",
			width: 200,
			hide: true,
			excelParams:{
				startRow:2,
				colIndex:6,
				colWidth : 13,
				alwaysIsHide:true,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
					valueDefault : 2
				}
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
					colIndex:7,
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
			}else {
				this.EditedData = {
					lvCd:"",
					model : "",
					work : "",
					lv : "",
					requireCount : "",
				};
			}
		}
	}
	
	
/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : LvManageDetailData = {
		lvCd:"",
		model : "",
		work : "",
		lv : "",
		requireCount : "",
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;
	


	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.loadingService.showLoading();
		
		this.EditedData.lvCd = selectRecord.lvCd;
		this.EditedData.model = selectRecord.mdlCd;
		this.EditedData.work = selectRecord.wrkCd;

		this.EditedData.lv = selectRecord.lv;
		this.EditedData.requireCount = selectRecord.requireCount;


		this.loadingService.hideLoading();

	}



	//言語別タブ操作
	onSelectLangTab(tabmd: number) {
		this.langTabMode = tabmd;
		this.onSetSelectTab.emit(tabmd);
		//this.updateClmDef();
	}



	onAdd(){
		this.loadingService.showLoading();

		this.LvManageService
			.checkRequired(this.EditedData).pipe(
			take(1),
			finalize(() => {
				if(this.loadingService.hideLoading() != null){
					this.loadingService.hideLoading()
				};
			}),)
			.subscribe(
				(x) => {
					if(this.EditedData.requireCount >= x){
						this.LvManageService
						.addLevel((this.EditedData)).pipe(
						take(1),
						finalize(() => {
							this.loadingService.hideLoading();
						}),)
						.subscribe(
							(x) => {
								this.onSearchLv();
							},
							(error) => {
								console.error(error);
								this.loadingService.hideLoading();
								this.errorService.showBackEndError(error, "insert");
							}
						);
					}
					else{
						this.messageService
						.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("manage.exceluse.message.E08"),
							0,
							4
						)
					}
				},	
				(error) => {
					console.error(error);
				}
			);
	};
 
	 onUpdate(){
		//this.onCheckRequired();
		this.loadingService.showLoading();

		 this.LvManageService
		.checkRequired(this.EditedData).pipe(
		take(1),
		finalize(() => {
			if(this.loadingService.hideLoading() != null){
				this.loadingService.hideLoading()
			};
		}),)
		.subscribe(
				(x) => {
					if(this.EditedData.requireCount >= x){
						this.LvManageService
						.updateLevel((this.EditedData)).pipe(
						take(1),
						finalize(() => {
							this.loadingService.hideLoading();
						}),)
						.subscribe(
							(x) => {
								this.onSearchLv();
							},
							(error) => {
								console.error(error);
								this.errorService.showBackEndError(error, "update");
							}
						);
					}else{
						this.messageService
						.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("manage.exceluse.message.E08"),
							0,
							4
						)
					}
				},
				(error) => {
					console.error(error);
				}
			);
	};
	
	onDelete(){
		this.loadingService.showLoading();
		this.LvManageService
			.deleteLevel((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchLv();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "delete");
				}
			);
	};


	/* 整数のみの制約	*/
	isInteger(param : string){	
		let num : number = Number(param);
		return (
			Number.isInteger(num)
		);
	}
	
	/* 自然数のみの制約	*/
	isNaturalNumber(param : string){	
		let num : number = Number(param);
		return (
			Number.isInteger(num) &&
			num >= 0
		);
	}
	async exportExcel(){
		let fileName = this.translateService.instant("manage.tabs.lvManage") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet,this.lvManageTemplate.lvTemplate);
		await this.excelClientService.writeAgGridToSheet(this.resultGrid,worksheet,true)
		this.excelClientService.saveWorkbook(workbook,fileName);
	}

	

	async importExcel(file){
		const workbook = new Excel.Workbook();
				let dataImport = [];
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
						const version = worksheet.getCell('G1').value
						if(version == null || version != this.globals.versionMaster02){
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
								const row = worksheet.getRow(i);
								dataImport.push({
									levelSeqNo: this.getCellValue(1, row, false),
									modelName: this.getCellValue(2, row, false),
									workName: this.getCellValue(3, row, false),
									level: this.getCellValue(4, row, false),
									requestNumber: this.getCellValue(5, row, false),
									actionFlag : this.getCellValue(6, row, false),
								})
							}
						//	console.log(dataImport)
							this.processImportExcel(dataImport)
						}
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelLvMaster(dataImport).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {                                    
						const importCompRef = this.dialogService.Instantiate(ResultImportDialogComponent);
						const importDialog = importCompRef.instance as ResultImportDialogComponent
						const exportComponent = importDialog.open(x.data);
						this.hide();                                 
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
				}
			);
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
	ngOnDestroy(){
		if(this.exportSubcribe) this.exportSubcribe.unsubscribe();
		if(this.importSubcribe) this.importSubcribe.unsubscribe();
		if(this.reloadAfterImport) this.reloadAfterImport.unsubscribe();
		if (!!this.translateSubscription) {
			this.translateSubscription.unsubscribe();
		}
	}


}
