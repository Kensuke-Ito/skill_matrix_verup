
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
import { ErrorCodeMess, ErrorService } from "@app/services/error.service";
import { ColDef } from "ag-grid";
import { Subscription } from "rxjs";
import { Mst } from "@app/data/mst";
import * as moment from 'moment';
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";
import { MstColumnSearchTargetCondition } from "@app/data/manage/mst-column/mst-column-search-condition";
import { MstColumnService } from "@app/services/manage/mst-column.service";
import { MstColumnGridData } from "@app/data/manage/mst-column/mst-column-grid-data.model";
import { MstColumnDetailData } from "@app/data/manage/mst-column/mst-column-detail-data.model";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { ColumnManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-column-template";
import * as Excel from "exceljs";
import { ImportService } from "@app/services/import.service";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";
import { LcDialogComponent } from "@app/components/dialogs/lcDialog/lcDialog.component";
import { LcDialogService } from "@app/services/lcDialog.service";

@Component({
	selector: "app-mst-column",
	templateUrl: "./mst-column.component.html",
	styleUrls: ["./mst-column.component.css"]
})
export class MstColumnComponent extends DialogCore implements OnInit, OnDestroy {
	@Input() TabMode: number;
	/** 対象マスタ選択コンボボックスデータ */
	@Input() columnMst: Mst[] = [];
	/* 検索結果データ */
	gridData: MstColumnGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	canSearchAndClear: Boolean = false;
	@Output() search: EventEmitter<MstColumnSearchTargetCondition> = new EventEmitter<MstColumnSearchTargetCondition>();
	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();
	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listColumn') listColumn = new EventEmitter<any[]>();
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;
	translateSubscription: Subscription;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	exTraShowToolTip: boolean = false;
	private _exTraMessError: Map<any, string> = new Map();

	constructor(
		private translate: TranslateService,
		private messageService: MessageService,
		private translateService: TranslateService,
		private userService: UserService,
		private router: Router,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private MstColumnService: MstColumnService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private columnManageTemplate: ColumnManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
		private lcDService : LcDialogService
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchColumn();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 6){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 6 && x.file){
				this.importExcel(x.file);
			}
		})
	}
	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];
	/** 検索条件Data */
	searchCondition: MstColumnSearchTargetCondition = MstColumnSearchTargetCondition.Default;

	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManageColumn")) {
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
		this.columnMst.push({ id: MstColumnSearchTargetCondition.Department, name: this.translate.instant("manage.mstColumn.condition.item.department") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.LC, name: this.translate.instant("manage.mstColumn.condition.item.lc") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.Cls, name: this.translate.instant("manage.mstColumn.condition.item.class") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.Model, name: this.translate.instant("manage.mstColumn.condition.item.model") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.Work, name: this.translate.instant("manage.mstColumn.condition.item.work") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.Parts, name: this.translate.instant("manage.mstColumn.condition.item.parts") });
		this.columnMst.push({ id: MstColumnSearchTargetCondition.CsBusinessOffice, name: this.translate.instant("manage.mstColumn.condition.item.CsBusinessOffice") });
		this.loadingService.hideLoading();
	}

	changeLinkedCond(){
		if((!this.searchCondition || ([0,'0',''].indexOf(this.searchCondition) >-1))){
			this.globals.requiredExport =  false;
			this.globals.requiredImport = false;
			this.resultGrid.setData([]);
			this.gridData = [];
			this.canViewResult = false;
			this.EditedData = {
				target: "",
				columnId:"",
				columnNameJA : "",
				columnNameEN : "",
				columnNameZH : "",
				columnNameZW : "",
				odr : "",
				businessNo: "",
				lcList : []
			};
		}
	}

	/** クリアボタン押下 */
	onClear() {
		this.globals.requiredExport =  false;
		this.globals.requiredImport = false;
		this.resultGrid.setData([]);
		this.gridData = [];
		this.canViewResult = false;
		this.searchCondition = MstColumnSearchTargetCondition.Default;
		this.EditedData = {
			target: "",
			columnId:"",
			columnNameJA : "",
			columnNameEN : "",
			columnNameZH : "",
			columnNameZW : "",
			odr : "",
			businessNo: "",
			lcList : []
		};
	}

	subSearch = MstColumnSearchTargetCondition.Default;
	/** 検索 */
	onSearchColumn() {
		this.resetToolTip();
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.subSearch = this.searchCondition;
		this.MstColumnService
			.getMstColumnData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x :MstColumnGridData = {
							target: this.searchCondition,
							targetNm: this.getColumnMaster(this.searchCondition),
							columnId: record.columnCode,
							colName: record.columnName,
							odr: record.odr,
							dyupd: moment(record.updateDate, "YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.updateUser,
							lcName: this.renderLc(record),
							columnNameJA: record.nameJa,
							columnNameEN: record.nameEn,
							columnNameZH: record.nameZh,
							columnNameZW: record.nameZw,
							lcList: record.lcList,
							businessNo: record.businessNo
						}
						return x;
					});
					this.setColDef();
					this.setGrid();
					this.listColumn.emit(this.gridData);
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	renderLc(record, lang = this.translate.getDefaultLang()){
		let res = "";
		if(record.lcList && record.lcList != null){
			res = (record.lcList.map(x=>x["lcNm"+lang]) || []).join("、");
		}
		return res;
	}

	/** 検索結果一覧 */
	resultData = [];
	resultColumnDefs: ColDef[] = [];
	setColDef(){
		this.resultColumnDefs = [] as ColDef[];
		let def : any = [
			{
				headerName: this.translate.instant("manage.mstColumn.resultgrid.target"),
				field: "target",
				tooltipField: "target",
				hide:true,
				width: 200			
			},
			{
				headerName: "",
				field: "targetNm",
				tooltipField: "targetNm",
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
				headerName: this.translate.instant("manage.mstColumn.resultgrid.columnId"),
				field: "columnId",
				tooltipField: "columnId",
				hide:true,
				width: 100,
				excelParams:{
					startRow:2,
					alwaysIsHide:true,
					colIndex:2,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: this.translate.instant("manage.mstColumn.resultgrid.colName"),
				field: "colName",
				tooltipField: "colName",
				width: 250,
				excelParams:{
					startRow:2,
					colIndex: this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 4 : 3,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: this.translate.instant("manage.mstColumn.resultgrid.businessNo"),
				field: "businessNo",
				tooltipField: "businessNo",
				width: 100,
				hide:!(this.searchCondition == MstColumnSearchTargetCondition.CsBusinessOffice),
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
				headerName: this.translate.instant("manage.mstColumn.resultgrid.odr"),
				field: "odr",
				tooltipField: "odr",
				width: 80,
				excelParams:{
					startRow:2,
					colIndex:  this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 5 : 4,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: this.translateService.instant("checkTarget.condition.LC"),
				field: "lcName",
				tooltipField: "lcName",
				width: 140,
				hide:!(this.searchCondition == MstColumnSearchTargetCondition.Model),
				excelParams:{
					startRow:2,
					colIndex: 5,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: this.translate.instant("manage.mstColumn.resultgrid.dyupd"),
				field: "dyupd",
				tooltipField: "dyupd",
				width: 120
			},
			{
				headerName: this.translate.instant("manage.mstColumn.resultgrid.usrupd"),
				field: "usrupd",
				tooltipField: "usrupd",
				width: 120
			},
			{
				headerName: "",
				field: "columnNameJA",
				hide: true,
				width: 120,
				excelParams:{
					startRow:2,
					alwaysIsHide:true,
					colIndex: this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 6 : 5,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: "",
				field: "columnNameEN",
				hide: true,
				width: 120,
				excelParams:{
					startRow:2,
					alwaysIsHide:true,
					colIndex: this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 7 : 6,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: "",
				field: "columnNameZH",
				hide: true,
				width: 120,
				excelParams:{
					startRow:2,
					alwaysIsHide:true,
					colIndex: this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 8 : 7,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName: "",
				field: "columnNameZW",
				hide: true,
				width: 120,
				excelParams:{
					startRow:2,
					alwaysIsHide:true,
					colIndex: this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 9 : 8,
					cellParams : {
						border : ExcelConst.borderThinBlack,
						alignment : ExcelConst.alignMiddleLeft,
						font : ExcelConst.fontMerio,
					}
				}
			},
			{
				headerName:"",
				field: "actionFlag",
				tooltipField: "actionFlag",
				width: 200,
				hide: true,
				excelParams:{
					startRow:2,
					colIndex: this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ?  10 : 9,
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
						colIndex:this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 11 : 10,
						hidden : true,
						colWidth : 13,
						cellParams : {
					}
				}		
			},
		];
		this.resultColumnDefs =  def;
	}
	/** Gridのcolumn設定 */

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
					target: "",
					columnId:"",
					columnNameJA : "",
					columnNameEN : "",
					columnNameZH : "",
					columnNameZW : "",
					odr : "",
					businessNo: "",
					lcList : []
				};
			}
		}
	}
	
/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : MstColumnDetailData = {
		target: "",
		columnId:"",
		columnNameJA : "",
		columnNameEN : "",
		columnNameZH : "",
		columnNameZW : "",
		odr : "",
		businessNo : "",
		lcList : []
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;
	rowSelect : any = {};

	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.resetToolTip();
		this.loadingService.showLoading();
		this.rowSelect = selectRecord;
		this.MstColumnService
			.getColumnDetailData(selectRecord.target, selectRecord.columnId).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.EditedData.target = selectRecord.target;
					this.EditedData.columnId = x.columnCode;
					this.EditedData.columnNameJA = x.nameJa;
					this.EditedData.columnNameEN = x.nameEn;
					this.EditedData.columnNameZH = x.nameZh;
					this.EditedData.columnNameZW = x.nameZw;
					this.EditedData.odr = x.odr.toString();
					this.EditedData.businessNo = x.businessNo;
					//グリッド側が持つデータも入れる
					/*
					this.EditedData.lc = selectRecord.lcCd;
					this.EditedData.cls = selectRecord.clsCd;
					this.EditedData.model = selectRecord.mdlCd;
					this.EditedData.work = selectRecord.wrkCd;
					this.EditedData.parts = selectRecord.ptCd;
					*/
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	//言語別タブ操作
	onSelectLangTab(tabmd: number) {
		this.langTabMode = +tabmd;
		this.onSetSelectTab.emit(tabmd);
		this.rowSelect.lcName = this.renderLc(this.rowSelect,this.getLangTab())
		//this.updateClmDef();
	}

	getLangTab(){
		switch(this.langTabMode){
			case 0: return 'ja';
			case 1: return 'en';
			case 2: return 'zh';
			case 3: return 'zw';
		}
	}

	onAdd(){
		this.loadingService.showLoading();
		this.EditedData.target = (this.EditedData.target != "") ? this.EditedData.target : this.searchCondition;
		this.EditedData.lcList = this.rowSelect.lcList;
		this.MstColumnService
			.addColumn((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					if(this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice){
						if(x != ""){
							let res = JSON.parse(x);
							if(res.errorCode){
								this.exTraShowToolTip = true;
								this._exTraMessError.set(this.EditedData.businessNo, this.translate.instant(ErrorCodeMess[res.errorCode]).replace("{0}", this.translate.instant("manage.mstColumn.resultgrid.businessNo")));
							}else{
								this.onSearchColumn();
							}
						}
					}else{
						this.onSearchColumn();
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "insert");
				}
			);
	};

	onUpdate(){
		this.loadingService.showLoading();
		this.EditedData.lcList = this.rowSelect.lcList;
		this.MstColumnService
			.updateColumn((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					if(this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice){
						if(x != ""){
							let res = JSON.parse(x);
							if(res.errorCode){
								this.exTraShowToolTip = true;
								this._exTraMessError.set(this.EditedData.businessNo, this.translate.instant(ErrorCodeMess[res.errorCode]).replace("{0}", this.translate.instant("manage.mstColumn.resultgrid.businessNo")));
							}else{
								this.onSearchColumn();
							}
						}
					}else{
						this.onSearchColumn();
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "update");
				}
			);
	};
	
	onDelete(){
		this.loadingService.showLoading();

		this.MstColumnService
			.deleteColumn((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchColumn();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error, "delete");
				}
			);
	};

	cannotAdd(): boolean{
		return this.EditedData.columnNameJA == '' ||  
		this.EditedData.columnNameEN == '' ||
		this.EditedData.columnNameZH == '' ||
		this.EditedData.columnNameZW == '' ||
		!this.isInteger(this.EditedData.odr) ||
		(this.EditedData.odr.length == 0 ) ||
		(this.subSearch == '4' && this.rowSelect.lcName == '') ||
		(this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice && !this.isValidBusinessNo()) ? true : null;
	}

	cannotUppdate(): boolean{
		return this.EditedData.columnId == '' ||
		this.EditedData.columnNameJA == '' ||  
		this.EditedData.columnNameEN == '' ||  
		this.EditedData.columnNameZH == '' ||  
		this.EditedData.columnNameZW == '' ||  
		!this.isInteger(this.EditedData.odr) ||
		(this.EditedData.odr.length == 0 )||
		(this.subSearch == '4' && this.rowSelect.lcName == '') ||
		(this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice && !this.isValidBusinessNo()) ? true : null;
	}

	/* 整数のみの制約	*/
	isInteger(param: string){
		let num : number = Number(param);
		return Number.isInteger(num);
	}

	/* 自然数のみの制約	*/
	isNaturalNumber(param: string){	
		let num : number = Number(param);
		return (
			Number.isInteger(num) &&
			num >= 0
		);
	}

	isValidBusinessNo(){
		let businessNo = Number(this.EditedData.businessNo);
		return this.EditedData.businessNo && Number.isInteger(businessNo) && !/^\d+[.,]+$/.test(this.EditedData.businessNo.toString());
	}

	/* YYYY/MM/DD形式の制約	*/
	isDateFormat(param : string | Date){	
		if(param == "") { return true;}
		let dayParam : moment.Moment = moment(param,"YYYY/MM/DD")//.format("YYYY/MM/DD"),
		return (dayParam.format() != "Invalid date");
	}

	async exportExcel(){
		let fileName = this.translateService.instant("manage.tabs.column") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		let modelTemmp = {
			[MstColumnSearchTargetCondition.Model]: "2",
			[MstColumnSearchTargetCondition.CsBusinessOffice]: "3",
		}
		this.excelClientService.createTemplate(worksheet, this.columnManageTemplate['columnTemplate'+(modelTemmp[this.subSearch] ? modelTemmp[this.subSearch] : '')]);
		await this.excelClientService.writeAgGridToSheet(this.resultGrid, worksheet, true)
		this.excelClientService.saveWorkbook(workbook, fileName);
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
						const version = worksheet.getCell((this.subSearch == '4' || this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice ? 'K1' : 'J1')).value;
						if(version == null || version != this.globals.versionMaster07){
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
							let colm = [
								...["columnMaster", "masterCode", ...((this.subSearch == MstColumnSearchTargetCondition.CsBusinessOffice) ? ["businessNo"] : []), "itemName", "odr"]
								,...((this.subSearch == '4') ? ["lcName"] : [])
								,...["nameJa", "nameEn", "nameZh", "nameZw", "actionFlag"]
							];
							for(let i = 2; i <= c; i++){
								const row = worksheet.getRow(i);
								let a = {};
								for(let j = 0; j< colm.length;j++){
                                    let cell : any = row.getCell(j+1);
                                    let strCell = (typeof cell.value == 'object') ? cell.text : (cell.value || "").toString();
                                    a[colm[j]] = strCell;
                                }
								dataImport.push(a);
							}
							this.processImportExcel(dataImport)
						}
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelColumnMaster(dataImport).pipe(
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

	getColumnMaster(target){
		let columnMaster;
		switch (target){
			case "1":
				columnMaster = "部門"
				break;
			case "2":
				columnMaster = "L/C"
				break;
			case "3":
				columnMaster = "分類"
				break;
			case "4":
				columnMaster = "機種"
				break;
			case "5":
				columnMaster = "作業"
				break;
			case "6":
				columnMaster = "部位"
				break;
			case "7":
				columnMaster = "CS事業所"
				break;
			default :
				throw new Error("Column not Selected.");
		}
		return columnMaster;
	}

	openLcDialog(){
		const lcCompRef = this.dialogService.Instantiate(LcDialogComponent);
		const lcDialog = lcCompRef.instance as LcDialogComponent;
		const lcDialogRef = lcDialog.open(this.rowSelect.lcList,this.getLangTab());
		lcDialog.returnData.pipe(take(1)).subscribe((res) => {
			this.rowSelect.lcList = res;
			this.rowSelect.lcName = this.renderLc(this.rowSelect,this.getLangTab());
	
			// this.resultGrid.gridApi.redrawrows();
		});
	}
	
	ngOnDestroy(){
		if(this.exportSubcribe) this.exportSubcribe.unsubscribe();
		if(this.importSubcribe) this.importSubcribe.unsubscribe();
		if(this.reloadAfterImport) this.reloadAfterImport.unsubscribe();
		if (!!this.translateSubscription) {
			this.translateSubscription.unsubscribe();
		}
	}

	private resetToolTip() {
		this.exTraShowToolTip = false;
		this._exTraMessError = new Map();
	}

	get exTraMessError(){
		return this._exTraMessError.get(this.EditedData.businessNo);
	}
}
