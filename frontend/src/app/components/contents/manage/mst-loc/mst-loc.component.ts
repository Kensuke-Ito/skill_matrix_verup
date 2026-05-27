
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
import { Subscription } from "rxjs";
import { Mst } from "@app/data/mst";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス
import * as moment from 'moment';
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { MstLocationSearchCondition } from "@app/data/manage/mst-loc/mst-loc-search-condition";
import { MstLocationService } from "@app/services/manage/mst-loc.service";
import { MstLocationGridData } from "@app/data/manage/mst-loc/mst-loc-grid-data.model";
import { MstLocationDetailData } from "@app/data/manage/mst-loc/mst-loc-detail-data.model";
import { Globals } from "@app/globals";

import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { LocManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-loc-template";
import { ImportService } from "@app/services/import.service";
import * as Excel from "exceljs";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";

@Component({
	selector: "app-mst-loc",
	templateUrl: "./mst-loc.component.html",
	styleUrls: ["./mst-loc.component.css"]
})
export class MstLocationComponent extends DialogCore implements OnInit, OnDestroy {
	@Input() TabMode: number;
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() _officeMst: MstChild[] = [];
	@Input() officeMst: Mst[] = [];
	@Input() officeEditMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() _busyoMst: MstChild[] = [];
	@Input() busyoMst: Mst[] = [];
	
	/* 検索結果データ */
	gridData: MstLocationGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	
	@Output() search: EventEmitter<MstLocationSearchCondition> = new EventEmitter<MstLocationSearchCondition>();
	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();
	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listlocation') listlocation = new EventEmitter<any[]>();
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
		private MstLocationService: MstLocationService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private locManageTemplate: LocManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchMstLocation();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 5){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 5 && x.file){
				this.importExcel(x.file);
			}
		})
	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];
	/** 検索条件Data */
	searchCondition: MstLocationSearchCondition = {
		department: "",
		office: "",
		busyo: "",
	};

	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManageLocation")) {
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
		this.MstLocationService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this._officeMst = x.officeList;
					this._busyoMst = x.busyoList;
					this.officeEditMst = this._officeMst.map(r =>{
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
		} else {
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
			department: "",
			office: "",
			busyo: "",
		};

		this.EditedData = {
			busyoCode: "",
			department: "",
			office: "",
			busyoNameJA: "",
			busyoNameEN: "",
			busyoNameZH: "",
			busyoNameZW: "",
			odr: "",
		};
	}

	/** 検索 */
	onSearchMstLocation() {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.MstLocationService
			.getMstLocationData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x :MstLocationGridData = {
							/** 表示順 */
							odr: record.busyoOdr,
							/** 部門 */
							departmentCode: record.departmentCode,
							departmentName: record.departmentName,
							/** 拠点部署 */
							busyoCode: record.busyoNo,
							busyoName: record.busyoName,
							/** 事業所名 */
							officeCode: record.officeId,
							officeName: record.officeName,
							/** 更新 */
							dyupd: moment(record.updateDate,"YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.updateUser,
							busyoNameJA: record.nameJa,
							busyoNameEN: record.nameEn,
							busyoNameZH: record.nameZh,
							busyoNameZW: record.nameZw,
							//dyEnable: moment(record.dyEnable).format("YYYY/MM/DD"),
						}	
						return x;
						});
						
					this.setGrid();
					this.listlocation.emit(this.gridData)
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
			headerName: this.translate.instant("manage.mstLocation.resultgrid.odr"),
			field: "odr",
			tooltipField: "odr",
			width: 80,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 2,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.departmentCode"),
			field: "departmentCode",
			tooltipField: "departmentCode",
			hide:true,
			width: 80
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.departmentName"),
			field: "departmentName",
			tooltipField: "departmentName",
			width: 80,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 3,
				colWidth: 30,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.officeCode"),
			field: "officeCode",
			tooltipField: "officeCode",
			hide:true,
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.CSOfficeName"),
			field: "officeName",
			tooltipField: "officeName",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 4,
				colWidth: 30,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.busyoCode"),
			field: "busyoCode",
			tooltipField: "busyoCode",
			hide:true,
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 1,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.busyoName"),
			field: "busyoName",
			tooltipField: "busyoName",
			width: 120,
			
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.dyupd"),
			field: "dyupd",
			tooltipField: "dyupd",
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstLocation.resultgrid.usrupd"),
			field: "usrupd",
			tooltipField: "usrupd",
			width: 120
		},
		{
			headerName: "",
			field: "busyoNameJA",
			hide: true,
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 5,
				colWidth: 30,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: "",
			field: "busyoNameEN",
			hide: true,
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 6,
				colWidth: 30,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: "",
			field: "busyoNameZH",
			hide: true,
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 7,
				colWidth: 30,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: "",
			field: "busyoNameZW",
			hide: true,
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 8,
				colWidth: 30,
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
				colIndex: 9,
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
					colIndex:10,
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
		let x : String[] = this.gridData.map(r =>
				r.odr + "	" +
				r.departmentName + "	" +
				r.officeName + "	" +
				r.busyoName + "	" +
				r.dyupd + "	" +
				r.usrupd + "	" 
			) 
		//console.log("\r\n" + x.join("\r\n"))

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
					busyoCode: "",
					department: "",
					office: "",
					busyoNameJA: "",
					busyoNameEN: "",
					busyoNameZH: "",
					busyoNameZW: "",
					odr: "",
				};
			}
		}
	}
	
/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : MstLocationDetailData = {
		busyoCode: "",
		department: "",
		office: "",
		busyoNameJA: "",
		busyoNameEN: "",
		busyoNameZH: "",
		busyoNameZW: "",
		odr: "",
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;

	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.loadingService.showLoading();
		this.MstLocationService
			.getMstLocationDetailData(selectRecord.busyoCode).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.EditedData.busyoCode = x.busyoNo;
					this.EditedData.department = x.departmentCode;
					this.EditedData.office = x.officeId;
					this.EditedData.busyoNameJA = x.nameJa;
					this.EditedData.busyoNameEN = x.nameEn;
					this.EditedData.busyoNameZH = x.nameZh;
					this.EditedData.busyoNameZW = x.nameZw;
					this.EditedData.odr = x.odr;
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
		this.langTabMode = tabmd;
		this.onSetSelectTab.emit(tabmd);
		//this.updateClmDef();
	}

	onAdd(){
		this.loadingService.showLoading();

		this.MstLocationService
			.addMstLocation((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchMstLocation();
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

		this.MstLocationService
			.updateMstLocation((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchMstLocation();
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

		this.MstLocationService
			.deleteMstLocation((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchMstLocation();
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
		let fileName = this.translateService.instant("manage.tabs.location").replace("/","_") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet, this.locManageTemplate.locTemplate);
		await this.excelClientService.writeAgGridToSheet(this.resultGrid, worksheet, true)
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
						const version = worksheet.getCell('J1').value;
						if(version == null || version != this.globals.versionMaster06){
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
									busyoNo: this.getCellValue(1, row, false),
									odr: this.getCellValue(2, row, false),
									departmentName: this.getCellValue(3, row, false),
									officeName: this.getCellValue(4, row, false),
									nameJa: this.getCellValue(5, row, false),
									nameEn: this.getCellValue(6, row, false),
									nameZh: this.getCellValue(7, row, false),
									nameZw: this.getCellValue(8, row, false),
									actionFlag :this.getCellValue(9, row, false),
								})
							}
							//console.log(dataImport)
							this.processImportExcel(dataImport)
						}
						
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelBusyoMaster(dataImport).pipe(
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
