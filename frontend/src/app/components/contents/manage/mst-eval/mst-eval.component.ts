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
import { Subscription } from "rxjs";
import { Mst } from "@app/data/mst";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス
import * as moment from 'moment';
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { MstEvalSearchCondition } from "@app/data/manage/mst-eval/mst-eval-search-condition";
import { MstEvalService } from "@app/services/manage/mst-eval.service";
import { MstEvalGridData } from "@app/data/manage/mst-eval/mst-eval-grid-data.model";
import { MstEvalDetailData } from "@app/data/manage/mst-eval/mst-eval-detail-data.model";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { EvalManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-eval-template";
import * as Excel from "exceljs";
import { ImportService } from "@app/services/import.service";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";

@Component({
	selector: "app-mst-eval",
	templateUrl: "./mst-eval.component.html",
	styleUrls: ["./mst-eval.component.css"]
})
export class MstEvalComponent extends DialogCore implements OnInit, OnDestroy {
	@Input() TabMode: number;

	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() _officeMst: MstChild[] = [];
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() _busyoMst: MstChild[] = [];
	@Input() busyoMst: Mst[] = [];
	@Input() busyoEditMst: Mst[] = [];
	
	/* 検索結果データ */
	gridData: MstEvalGridData[] = [];

	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	reloadAfterImport;
	exportSubcribe;
	importSubcribe;
	rowChangeLog = [];
	
	
	@Output() search: EventEmitter<MstEvalSearchCondition> = new EventEmitter<MstEvalSearchCondition>();

	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();

	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listEval') listEval = new EventEmitter<any[]>();
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	translateSubscription: Subscription;

	constructor(
		private translate: TranslateService,
		private messageService: MessageService,
		private translateService: TranslateService,
		private userService: UserService,
		private router: Router,
		
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private MstEvalService: MstEvalService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private evalManageTemplate: EvalManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchEval();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 2){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 2 && x.file){
				this.importExcel(x.file);
			}
		})

	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];


	/** 検索条件Data */
	searchCondition: MstEvalSearchCondition = {
		evalUsrnm: "",
		department: "",
		office: "",
		busyo: "",
	};



	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManageEval")) {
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

		this.frameId = 0;
		this.frameWidth = this.ratio[this.frameId];
		
	}


	ngAfterViewInit() {
		this.loadingService.showLoading();

		this.MstEvalService
			.getCondition()
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this._officeMst = x.officeList;
					this._busyoMst = x.busyoList;
					this.busyoEditMst = this._busyoMst.map(r =>{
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


	}


	/** 
	 * 部門または事業所条件の変更イベント
	 * どちらかが変更された際にその下位要素の絞り込みを行う
	 * （「部門」→「事業所」→「拠点部署」の順 ）
	 */
	changeLinkedCond(){
		this.loadingService.showLoading();

		let tmp_busyoMst = this._busyoMst;
		if(!!this.searchCondition.department) {
			this.officeMst = this._officeMst.filter(r  =>
									r.parent == this.searchCondition.department
								).map(r =>{
								let x = new Mst();
								x.id = r.id;
								x.name = r.name
								return x;
							}).filter((item, index, self) =>
								self.findIndex(_item =>
									_item.id === item.id
								) === index
							);

			const officeIDs: string[] = this.officeMst.map(r => r.id);
			//対象事業所がなければ無選択状態にリセット
			if(officeIDs.indexOf(this.searchCondition.office) == -1){
				this.searchCondition.office = "";
			}
			//孫要素の絞り込み
			tmp_busyoMst = tmp_busyoMst.filter(r  =>
				{
					return (officeIDs.indexOf(r.parent) >= 0);
				}
			);
		}else {
			this.officeMst = this._officeMst.map(r =>{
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

		if(!!this.searchCondition.office) {
			tmp_busyoMst = tmp_busyoMst.filter(r  =>
								r.parent == this.searchCondition.office
							);
			;
		}
		
		//対象拠点部署がなければ無選択状態にリセット
		if(tmp_busyoMst.map(r => r.id).indexOf(this.searchCondition.busyo) == -1){
			this.searchCondition.busyo = "";
		}
		this.busyoMst = tmp_busyoMst.map(r =>{
							let x = new Mst();
							x.id = r.id;
							x.name = r.name
							return x;
						}).filter((item, index, self) =>
							self.findIndex(_item =>
								_item.id === item.id
							) === index
						);

		this.loadingService.hideLoading();
	}



	/** クリアボタン押下 */
	onClear() {
		this.globals.requiredExport =  false;
		this.globals.requiredImport = false;
		this.resultGrid.setData([]);
		this.gridData = [];
		this.canViewResult = false;
		
		
		this.searchCondition = {
			evalUsrnm: "",
			department: "",
			office: "",
			busyo: "",
		};

		this.EditedData = {
			evalSeq: "",
		
			busyoCd: "",
			evalCd: "",
			odr: "",
		};
	}


	/** 検索 */
	onSearchEval() {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.MstEvalService
			.getMstEvalData(this.searchCondition)
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x :MstEvalGridData = {
							/** 評価者管理番号 */
							evalSeq: record.evaluatorSeqno,

							/** 部署情報  */
							busyoCd: record.busyoCode,
							busyoNm: record.bushoName,
							/** 評価者情報  */
							evalCd: record.evaluatorCode,
							evalNm: record.evaluatorName,
							/** 更新状況 */
							dyupd: moment(record.updateDate, "YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.updaterName,
							/** 表示順 */
							odr: record.evaluatorOrder,

							
						}
						return x;
						});
					this.setGrid();
					this.listEval.emit(this.gridData);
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
			headerName: this.translate.instant("manage.mstEval.resultgrid.evalSeq"),
			field: "evalSeq",
			tooltipField: "evalSeq",
			hide:true,
			width: this.translate.getDefaultLang() == 'ja' ?  100 : 210,
			excelParams:{
				startRow:2,
				colIndex:1,
				alwaysIsHide:true,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.busyoCd"),
			field: "busyoCd",
			tooltipField: "busyoCd",
			hide:true,
			
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.busyoNm"),
			field: "busyoNm",
			tooltipField: "busyoNm",
			width: 200,
			excelParams:{
				startRow:2,
				colIndex:4,
				alwaysIsHide:true,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
			
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.odr"),
			field: "odr",
			tooltipField: "odr",
			width: 80,
			excelParams:{
				startRow:2,
				colIndex:5,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.evalCd"),
			field: "evalCd",
			tooltipField: "evalCd",
			width: this.translate.getDefaultLang() == 'ja' ?  100 : 210,
			excelParams:{
				startRow:2,
				colIndex:2,
				alwaysIsHide:true,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.evalNm"),
			field: "evalNm",
			tooltipField: "evalNm",
			width: 200,
			excelParams:{
				startRow:2,
				colIndex:3,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.dyupd"),
			field: "dyupd",
			tooltipField: "dyupd",
			width: 100
		},
		{
			headerName: this.translate.instant("manage.mstEval.resultgrid.usrupd"),
			field: "usrupd",
			tooltipField: "usrupd",
			width: 200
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
					evalSeq: "",
				
					busyoCd: "",
					evalCd: "",
					odr: "",
				};
			}
		}
	}
	
	
/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : MstEvalDetailData = {
		evalSeq: "",
	
		busyoCd: "",
		evalCd: "",
		odr: "",
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;
	


	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.loadingService.showLoading();

		//グリッド側が持つデータを入れる
		this.EditedData.evalSeq = selectRecord.evalSeq;

		this.EditedData.busyoCd = selectRecord.busyoCd;
		this.EditedData.evalCd = selectRecord.evalCd;
		this.EditedData.odr = selectRecord.odr;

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

		this.MstEvalService
			.addEval((this.EditedData))
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.onSearchEval();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();

					if(typeof error.error == "string"){
						error.error = JSON.parse(error.error);
					}
					if(error.error.exception=="jp.co.muratec.exception.UserNotRegisteredException"){
						this.messageService.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("message.K003"),
							0,
							4
						);
					} else {
						this.errorService.showBackEndError(error, "insert");
					}
				}
			);
	};

	onUpdate(){
		this.loadingService.showLoading();

		this.MstEvalService
			.updateEval((this.EditedData))
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.onSearchEval();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					if(typeof error.error == "string"){
						error.error = JSON.parse(error.error);
					}
					if(error.error.exception=="jp.co.muratec.exception.UserNotRegisteredException"){
						this.messageService.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("message.K003"),
							0,
							4
						);
					} else {
						this.errorService.showBackEndError(error, "update");
					}
				}
			);
	};
	
	onDelete(){
		this.loadingService.showLoading();

		this.MstEvalService
			.deleteEval((this.EditedData))
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.onSearchEval();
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

	/* YYYY/MM/DD形式の制約	*/
	isDateFormat(param : string | Date){	
		
		if(param == "") { return true;}
		let dayParam : moment.Moment = moment(param,"YYYY/MM/DD")//.format("YYYY/MM/DD"),
		//console.log(dayParam);
		//console.log(dayParam.format());
		return (dayParam.format() != "Invalid date");
	}
	async exportExcel(){
		let fileName = this.translateService.instant("manage.tabs.evaluator") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet,this.evalManageTemplate.evalTemplate);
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
						const version = worksheet.getCell('G1').value
						let c = worksheet.rowCount || 1

						if(version == null || version != this.globals.versionMaster03){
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
									evaluatorSeqno: this.getCellValue(1, row, false),
									evaluatorCode: this.getCellValue(2, row, false),
									evaluatorName: this.getCellValue(3, row, false),
									bushoName: this.getCellValue(4, row, false),
									evaluatorOrder: this.getCellValue(5, row, false),
									actionFlag : this.getCellValue(6, row, false),
								})
							}
							//console.log(dataImport)
							// call api for Level master
							this.processImportExcel(dataImport)
						}
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelEvalMaster(dataImport)
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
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
