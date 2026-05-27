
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
import * as moment from 'moment';
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";
import { MstPartnerSearchCondition } from "@app/data/manage/mst-partner/mst-partner-search-condition";
import { MstPartnerService } from "@app/services/manage/mst-partner.service";
import { MstPartnerGridData } from "@app/data/manage/mst-partner/mst-partner-grid-data.model";
import { MstPartnerDetailData } from "@app/data/manage/mst-partner/mst-partner-detail-data.model";
import { Globals } from "@app/globals";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { PartnerManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-partner-template";
import * as Excel from "exceljs";
import { ImportService } from "@app/services/import.service";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";

@Component({
	selector: "app-mst-partner",
	templateUrl: "./mst-partner.component.html",
	styleUrls: ["./mst-partner.component.css"]
})
export class MstPartnerComponent extends DialogCore implements OnInit, OnDestroy {
	@Input() TabMode: number;
	/** 拠点部署コンボボックスデータ */
	@Input() busyoMst: Mst[] = [];
	/* 検索結果データ */
	gridData: MstPartnerGridData[] = [];
	/* 検索結果・編集欄表示可否 */
	canViewResult: Boolean = false;
	reloadAfterImport;
	rowChangeLog = [];
	exportSubcribe;
	importSubcribe;
	
	@Output() search: EventEmitter<MstPartnerSearchCondition> = new EventEmitter<MstPartnerSearchCondition>();
	@Output() onShowList: EventEmitter<string> = new EventEmitter<string>();
	@Output() onShowNewAdd: EventEmitter<void> = new EventEmitter<void>();
	@Output() onSetSelectTab: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangeNext: EventEmitter<number> = new EventEmitter<number>();
	@Output() onTabtabChangePrevious: EventEmitter<number> = new EventEmitter<number>();
	@Output('listPartner') listPartner = new EventEmitter<any[]>();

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
		private MstPartnerService: MstPartnerService,
		private globals : Globals,
		private excelClientService : ExcelClientService,
		private partnerManageTemplate: PartnerManageTemplate,
		private service: ImportService,
		private dialogService: DialogService,
	) {
		super();
		this.reloadAfterImport = this.globals.subjectReload.subscribe(x=>{
			if(x && x.data) this.onSearchPartner();
			if(x && x.logChange) this.rowChangeLog = x.logChange
		});
		this.exportSubcribe = this.excelClientService.exportSubject.subscribe(x=>{
			if(x == 4){
				this.exportExcel();
			}
		});
		this.importSubcribe = this.excelClientService.importSubject.subscribe(x=>{
			if(x.parentId == 4 && x.file){
				this.importExcel(x.file);
			}
		})
	}

	ratio = [[20, 60, 20]];
	frameId: number;
	frameWidth: number[];
	/** 検索条件Data */
	searchCondition: MstPartnerSearchCondition = {
		usrnm: "",
		usrid: "",
		busyo: "",
	};

	/** 初期化処理 */
	ngOnInit() {
		if (!this.userService.isAuth("authManagePartner")) {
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

		this.MstPartnerService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.busyoMst = x.busyoList;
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
		this.globals.requiredExport =  false;
		this.globals.requiredImport = false;
		this.resultGrid.setData([]);
		this.gridData = [];
		this.canViewResult = false;
		this.searchCondition = {
			usrnm: "",
			usrid: "",
			busyo: "",
		};
		this.EditedData = {
			usrid:  "",
			category2:  "",
			category3:  "",
			usrnm:  "",
		};
	}

	/** 検索 */
	onSearchPartner() {
		this.globals.requiredExport = true;
		this.globals.requiredImport = true;
		//this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.search.emit(this.searchCondition);
		this.MstPartnerService
			.getMstPartnerData(this.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x.map((record) => {
						let x: MstPartnerGridData = {
							/** 拠点部署  */
							busyoNo1: record.busyoNoA,
							categoryNm2: record.busyoNameA,
							busyoNo2: record.busyoNoB,
							categoryNm3: record.busyoNameB,
							/** 社員情報 */
							usrid: record.employeeCode,
							usrnm: record.employeeName,
							dyupd: moment(record.dayUpdate,"YYYYMMDDHHmmss").format("YYYY/MM/DD"),
							usrupd: record.userUpdate,
						}
						return x;
						});
					this.setGrid();
					this.listPartner.emit(this.gridData);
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
			headerName: this.translate.instant("manage.mstPartner.resultgrid.busyoNo1"),
			field: "busyoNo1",
			tooltipField: "busyoNo1",
			hide:true,
			width: 80,			
		},
		{
			headerName: this.translate.instant("manage.mstPartner.resultgrid.categoryNm2"),
			field: "categoryNm2",
			tooltipField: "categoryNm2",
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
			headerName: this.translate.instant("manage.mstPartner.resultgrid.busyoNo2"),
			field: "busyoNo2",
			tooltipField: "busyoNo2",
			hide:true,
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstPartner.resultgrid.categoryNm3"),
			field: "categoryNm3",
			tooltipField: "categoryNm3",
			width: 120,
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
			headerName: this.translate.instant("manage.mstPartner.resultgrid.usrid"),
			field: "usrid",
			tooltipField: "usrid",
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
			headerName: this.translate.instant("manage.mstPartner.resultgrid.usrnm"),
			field: "usrnm",
			tooltipField: "usrnm",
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
			headerName: this.translate.instant("manage.mstPartner.resultgrid.dyupd"),
			field: "dyupd",
			tooltipField: "dyupd",
			width: 120
		},
		{
			headerName: this.translate.instant("manage.mstPartner.resultgrid.usrupd"),
			field: "usrupd",
			tooltipField: "usrupd",
			width: 120
		},
		{
			headerName:"",
			field: "actionFlag",
			tooltipField: "actionFlag",
			width: 200,
			hide: true,
			excelParams:{
				startRow:2,
				colIndex: 5,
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
					colIndex:6,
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
					usrid:  "",
					category2:  "",
					category3:  "",
					usrnm:  "",
				};
			}
		}
	}
	
/****************************************** 右ペイン表示  *********************************/

	/** 編集後データ */
	EditedData : MstPartnerDetailData = {
		usrid:  "",
		category2:  "",
		category3:  "",
		usrnm:  "",
	};

	/** 表で選択したアイテムのコード */
	@Input() langTabMode: number = 0;
	/** Grid項目選択時 */
	onSelectedRow(selectRecord) {
		this.loadingService.showLoading();
		this.EditedData.usrid = selectRecord.usrid;
		this.EditedData.category2 = selectRecord.busyoNo1;
		this.EditedData.category3 = selectRecord.busyoNo2;
		this.EditedData.usrnm = selectRecord.usrnm;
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

		this.MstPartnerService
			.addPartner((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchPartner();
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

		this.MstPartnerService
			.updatePartner((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchPartner();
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

		this.MstPartnerService
			.deletePartner((this.EditedData)).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.onSearchPartner();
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
		let fileName = this.translateService.instant("manage.tabs.partner") + '.xlsx';
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheet(workbook,fileName);
		this.excelClientService.createTemplate(worksheet,this.partnerManageTemplate.partnerTemplate);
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
				const version = worksheet.getCell('F1').value;
				if(version == null || version != this.globals.versionMaster05){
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
									busyoNoA: this.getCellValue(1, row, false),
									busyoNoB: this.getCellValue(2, row, false),
									employeeCode: this.getCellValue(3, row, false),
									employeeName: this.getCellValue(4, row, false),
									actionFlag : this.getCellValue(5, row, false)
								})
							}
							//console.log(dataImport)
							this.processImportExcel(dataImport)
						}
					});
				});
	}

	processImportExcel(dataImport){
		this.service.importExcelPartnerMaster(dataImport).pipe(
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
