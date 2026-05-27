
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

import { MstEmpSearchCondition } from "@app/data/manage/mst-emp/mst-emp-search-condition";
import { MstEmpService } from "@app/services/manage/mst-emp.service";
import { MstEmpGridData } from "@app/data/manage/mst-emp/mst-emp-grid-data.model";
import { MstEmpDetailData } from "@app/data/manage/mst-emp/mst-emp-detail-data.model";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { EmpManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-emp-template";
import { ImportService } from "@app/services/import.service";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";
import * as Excel from "exceljs";


@Component({
	selector: "app-mst-emp",
	templateUrl: "./mst-emp.component.html",
	styleUrls: ["./mst-emp.component.css"]
})
export class MstEmpComponent  extends DialogCore implements OnInit, OnDestroy {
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
	gridData: MstEmpGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	
	@Output() search: EventEmitter<MstEmpSearchCondition> = new EventEmitter<MstEmpSearchCondition>();
	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();
	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listEmp') listEmp = new EventEmitter<any[]>();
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
		private MstEmpService: MstEmpService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private empManageTemplate :EmpManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchEmp();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 3){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 3 && x.file){
				this.importExcel(x.file);
			}
		})
	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];
	/** 検索条件Data */
	searchCondition: MstEmpSearchCondition = {
		usrnm: "",
		usrid: "",
		department: "",
		office: "",
		category2: "",
		category3: "",
	};

	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManageSyain")) {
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
		this.MstEmpService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this._officeMst = x.jigyosyoList;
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
		}
		//対象拠点部署がなければ無選択状態にリセット
		if(tmp_busyoMst.map(r => r.id).indexOf(this.searchCondition.category2) == -1){
			this.searchCondition.category2 = "";
		}
		if(tmp_busyoMst.map(r => r.id).indexOf(this.searchCondition.category3) == -1){
			this.searchCondition.category3 = "";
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
			usrnm: "",
			usrid: "",
			department: "",
			office: "",
			category2: "",
			category3: "",
		};
		this.EditedData = {
			empSeq:  "",
			busyo1:  "",
			busyo2:  "",
			usrid:  "",
		};
	}

	/** 検索 */
	onSearchEmp() {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition)
		this.MstEmpService
			.getMstEmpData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x: MstEmpGridData = {
							/** 社員管理番号 */
							empSeq: record.employeeSeqno,
							/** 部門 */
							dpmName: record.departmentName,
							/** 拠点部署  */
							busyoNo1: record.busyoNoA,
							categoryNm2: record.busyoNameA,
							busyoNo2: record.busyoNoB,
							categoryNm3: record.busyoNameB,
							/** 社員情報 */
							usrid: record.employeeCode,
							usrnm: record.employeeName,
							mail: record.mailAddress,
							dyupd: moment(record.dayUpdate,"YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.userUpdate,
							officeId: record.officeId,
							officeName: record.officeName,
						}
						return x;
						});
					this.setGrid();
					this.listEmp.emit(this.gridData)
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
			headerName: this.translate.instant("manage.mstEmp.resultgrid.empSeq"),
			field: "empSeq",
			tooltipField: "empSeq",
			hide:true,
			width: 80,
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
			headerName: this.translate.instant("manage.mstEmp.resultgrid.dpmName"),
			field: "dpmName",
			tooltipField: "dpmName",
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
			headerName: this.translate.instant("manage.mstEmp.resultgrid.officeId"),
			field: "officeId",
			tooltipField: "officeId",
			hide:true,
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.categoryNm1"),
			field: "officeName",
			tooltipField: "officeName",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 3,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.busyoNo1"),
			field: "busyoNo1",
			tooltipField: "busyoNo1",
			hide:true,
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.categoryNm2"),
			field: "categoryNm2",
			tooltipField: "categoryNm2",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 3,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.busyoNo2"),
			field: "busyoNo2",
			tooltipField: "busyoNo2",
			hide:true,
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.categoryNm3"),
			field: "categoryNm3",
			tooltipField: "categoryNm3",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 4,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.usrid"),
			field: "usrid",
			tooltipField: "usrid",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 5,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.usrnm"),
			field: "usrnm",
			tooltipField: "usrnm",
			width: 120,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 6,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.mail"),
			field: "mail",
			tooltipField: "mail",
			width: 200,
			excelParams:{
				startRow:2,
				alwaysIsHide:true,
				colIndex: 7,
				cellParams : {
					border : ExcelConst.borderThinBlack,
					alignment : ExcelConst.alignMiddleLeft,
					font : ExcelConst.fontMerio,
				}
			}
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.dyupd"),
			field: "dyupd",
			tooltipField: "dyupd",
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstEmp.resultgrid.usrupd"),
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
				colIndex: 8,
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
					colIndex:9,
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
					empSeq:  "",
					busyo1:  "",
					busyo2:  "",
					usrid:  "",
				};
			}
		}
	}

/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : MstEmpDetailData = {
		empSeq:  "",
		busyo1:  "",
		busyo2:  "",
		usrid:  "",
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;
	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.loadingService.showLoading();
		this.EditedData.empSeq = selectRecord.empSeq;
		this.EditedData.busyo1 = selectRecord.busyoNo1;
		this.EditedData.busyo2 = selectRecord.busyoNo2;
		this.EditedData.usrid = selectRecord.usrid;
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
		this.MstEmpService
			.addEmp((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchEmp();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();

					if(typeof error.error == "string"){
						error.error = JSON.parse(error.error);
					}
					if(error.error.exception=="jp.co.muratec.exception.UserNotExistsException"){
						this.messageService.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("message.K004"),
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
		this.MstEmpService
			.updateEmp((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchEmp();
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					if(typeof error.error == "string"){
						error.error = JSON.parse(error.error);
					}
					console.log(error)
					console.log(error.error)
					console.log(error.error.exception)
					if(error.error.exception=="jp.co.muratec.exception.UserNotExistsException"){
						this.messageService.open(
							this.translateService.instant("error.error"),
							this.translateService.instant("message.K004"),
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

		this.MstEmpService
			.deleteEmp((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchEmp();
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
		let fileName = this.translateService.instant("manage.tabs.employee") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet,this.empManageTemplate.empTemplate);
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
				const version = worksheet.getCell('I1').value
				if(version == null || version != this.globals.versionMaster04){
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
									employeeSeqno: this.getCellValue(1, row, false),
									busyoNoA: this.getCellValue(3, row, false),
									busyoNoB: this.getCellValue(4, row, false),
									employeeCode: this.getCellValue(5, row, false),
									employeeName: this.getCellValue(6, row, false),
									actionFlag : this.getCellValue(8, row, false),
								})
							}
							//console.log(dataImport)
							this.processImportExcel(dataImport)
						}
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelEmpMaster(dataImport).pipe(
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
