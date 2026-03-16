import { ModelsForm } from './../../../../data/exportAndImportSetSkill/ModelsForm';
import { Component, OnInit, Input, ViewChild, HostListener } from "@angular/core";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import { SkillInputTemplate } from "@app/components/exportExcelJS/excelTemplate/skill-input-template";
import { exportDataContion } from "@app/data/exportAndImportSetSkill/exportDataCondition";
import { Globals } from "@app/globals";
import { exportAndImportSetSkillService } from "@app/services/exportAndImportSetSkill.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { DialogService, MessageService } from "@cfw/service";
import { CollaboGridComponent, DialogCore, DialogResultType, MessageDialogType, MessageIconType } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import * as moment from "moment";
import { Subject, Observable } from "rxjs";
import { forkJoin } from "rxjs/observable/forkJoin";
import * as JSZip from 'jszip';
import * as FileSaver from 'file-saver';
import { CheckboxRender } from "./CheckboxRender";
import * as Excel from "exceljs";
import { dataImport } from "@app/data/exportAndImportSetSkill/dataImport";
import { dataDetailImport } from "@app/data/exportAndImportSetSkill/dataDetailImport";
import { DomSanitizer } from "@angular/platform-browser";
import { mdlObj } from "@app/data/exportAndImportSetSkill/modelObj";
import { SkillInputService } from "@app/services/skill-input.service";
import { ErrorService } from "@app/services/error.service";
import { List } from 'lodash';
import { ICount } from '@app/data/interface/ICount';

@Component({
	selector: "exportAndImportSetSkill-grid",
	templateUrl: "./exportAndImportSetSkill-grid.component.html",
	styleUrls: ["./exportAndImportSetSkill-grid.component.css"]
})
export class exportAndImportSetSkillGridComponent extends DialogCore implements OnInit {
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;
	@Input("notifyGrid") notifyGrid;
	@Input("busyo") busyo;
	@Input("evaluatorList") evaluatorList = [];
	// @Input() set notifyGrid(gd: checkSkillLvGridData[]) {
	// 	this.gridData = gd;
	// 	this.resultGrid.setData(gd);

	// 	//グリッド内見切れ回避
	// 	if (!!this.resultGrid.gridApi) {
	// 		this.resultGrid.gridApi.sizeColumnsToFit();
	// 	}
	// }
	dataImport: dataImport[] = [];
	modelcdList;
	notifyGridCLone;
	searchDataExport: exportDataContion[] = [];
	arrColumnHeaders;
	cbKeys = [];
	dataExport;
	arrWb = [];
	modelListIsChecked;

	countFile = 0;
	fileName: string;
	fileNameZip: string;
	fileSize: string;
	fileExt: string;
	fileUpload: File = null;

	arrayFile = [];
	listFileNameError = new Set<string>();
	listErrorInfo = [];
	listFileNameSuccess = [];
	frameworkComponents = {
		commonCheckbox: CheckboxRender
	};
	columnDefs = [];
	$chance: Subject<any> = new Subject<any>();
	year = (new Date()).getFullYear();
	_isDisabled: boolean = true;
	isSelected: boolean = false;
	modelsForm: ModelsForm = new ModelsForm();
	data;
	isImported: boolean = false;
	private importedDataInfo: exportDataContion[] = [];
	private errorInfoList: errorInfo[] = [];

	constructor(
		private translateService: TranslateService,
		private global: Globals,
		private service: exportAndImportSetSkillService,
		private loadingService: LoadingManageService,
		private messageService: MessageService,
		private excelClientService: ExcelClientService,
		private dialogService: DialogService,
		private _sanitizer: DomSanitizer,
		private skillInputService: SkillInputService,
		private errorService: ErrorService,
		private translate: TranslateService

	) {
		super();
	}

	ngOnInit() {
		this.$chance.subscribe(data => {
			let dataLength = this.notifyGrid.emplInfos.length;
			for (let i = 0; i < this.cbKeys.length; i++) {
				let a = this.notifyGrid.emplInfos.filter(x => { return x[this.cbKeys[i]] == true });
				let headerEl: any = document.querySelector('#' + this.cbKeys[i]);
				if (headerEl) headerEl.checked = (a.length == dataLength)
			}
			this.setDisabled();
		})

		this.translateService.onLangChange.subscribe(lang => {
			this.global.viewResult = false;
		})
	}

	ngOnChanges() {
		if (this.notifyGrid) {
			this.processData();
			this.importedDataInfo = [];
			if (this.notifyGrid.mterm && this.notifyGrid.mterm.year) {
				this.year = this.notifyGrid.mterm.year
			}
		}
		if (this.global.viewResult == false) {
			this.resultGrid.setData([]);
		}
	}

	processData() {
		let dataCol = { syaincb: false };
		this.cbKeys = [];
		let coldef: any = [
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.employeeName"),
				field: "nmsya",
				tooltipField: "nmsya",
				cellStyle: { 'text-align': 'left' },
				cellRenderer: 'commonCheckbox',
				cellRendererParams: { checkrow: true, colTakeEffect: this.cbKeys, field: "syaincb", sub: this.$chance },
				width: 150,
			}
		];
		for (let i = 0; i < this.notifyGrid.mdls.length; i++) {
			let col = {
				headerComponentParams: {
					template:
						`<div style="display:flex">
							<input class="cbheader" type= "checkbox" style="margin:0" id="${"cbmodel" + i}">
							<span  style="margin-left:5px">${this.translateService.instant("exportAndImportSetSkill.model")}</span>
						</div>`
				},
				field: "model" + i,
				width: 120,
				cellRenderer: 'commonCheckbox',
				cellRendererParams: { field: "cbmodel" + i, dataLength: this.notifyGrid.emplInfos.length, sub: this.$chance, colTakeEffect: this.cbKeys, fieldNmsya: "syaincb" } // key header
			}
			dataCol["model" + i] = this.notifyGrid.mdls[i].mdlnm;
			dataCol["cbmodel" + i] = false;
			this.cbKeys.push("cbmodel" + i);
			coldef.push(col);
		}
		for (let j = 0; j < this.notifyGrid.emplInfos.length; j++) {
			this.notifyGrid.emplInfos[j] = { ...this.notifyGrid.emplInfos[j], ...dataCol }
		}
		this.columnDefs = coldef;
		this.notifyGridCLone = JSON.parse(JSON.stringify(this.notifyGrid));
		this.resultGrid.setData(this.notifyGrid.emplInfos);
	}

	setColdef(coldef) {
		this.columnDefs = coldef;
	}

	handleDataExport() {
		this.searchDataExport = [];
		let isCheckSyain = this.checkCheckedSyain();
		if (!isCheckSyain) {
			this.messageService
				.open(
					this.translateService.instant(
						"error.error"
					),
					this.translateService.instant(
						"message.K010"
					),
					0,
					4
				)
			return false;
		}
		else {
			for (let i = 0; i < this.notifyGrid.emplInfos.length; i++) {
				if (!this.notifyGrid.emplInfos[i].syaincb) {
					continue;
				}
				else {
					let arr = [];
					let item: exportDataContion = new exportDataContion;
					item.syain = this.notifyGrid.emplInfos[i].syain;
					for (let k = 0; k < this.cbKeys.length; k++) {
						if (this.notifyGrid.emplInfos[i]['cbmodel' + k] == true) {
							arr.push(this.notifyGrid.emplInfos[i]['model' + k]);
						}
					}
					let arrListMdlCode = this.getmodelCode(arr);
					item.model = arrListMdlCode
					this.searchDataExport.push(item);
				}
			}
		}
		return true
	}

	getmodelCode(arr: any[]) {
		let mdlList: mdlObj[] = [];
		for (let j = 0; j < arr.length; j++) {
			const model = this.notifyGrid.mdls.find(mdl => mdl.mdlnm == arr[j]);
			if (model) {
				let mdlOb: mdlObj = new mdlObj;
				mdlOb.mdlnm = model['mdlnm'];
				mdlOb.mdlcd = model['mdlCd'];
				mdlList.push(mdlOb);
			}
			// for (let k = 0; k < this.notifyGrid.mdls.length; k++) {
			// 	if (arr[j] == this.notifyGrid.mdls[k]['mdlnm']) {
			// 		mdlOb.mdlnm = arr[j];
			// 		mdlOb.mdlcd = this.notifyGrid.mdls[k]['mdlCd'];
			// 	}
			// }
		}
		return mdlList;
	}

	checkCheckedSyain() {
		let countCheckSyain = 0;
		for (let i = 0; i < this.notifyGrid.emplInfos.length; i++) {
			if (this.notifyGrid.emplInfos[i].syaincb == true) {
				countCheckSyain++;
			}
		}
		if (countCheckSyain == 0) {
			return false;
		} else {
			return true;
		}
	}

	async export() {
		if (!this.handleDataExport()) {
			return;
		}
		this.loadingService.showLoading();
		this.modelListIsChecked = this.searchDataExport[0].model;
		const conditions = this.arrayToChunk(this.searchDataExport);
		const results = [];
		for (const condition of conditions) {
			const resp = await this.service.getDataExport(condition, this.year);
			let result = null;
			if (resp.errorCode) {
				result = resp.errorCode;
			} else {
				const dataLists = resp.dataList;
				result = this.createExcelWorkbook(condition, dataLists);
			}
			results.push(result);
		}
		for (const result of results) {
			if (typeof result == "string") {
				this.messageService.open(
					this.translateService.instant(
						"collaboFramework.collaboDialogTitle.notification"
					),
					this.translateService.instant(
						"error.angularError"
					),
					MessageDialogType.Ok,
					MessageIconType.Error
				);
				this.loadingService.hideLoading();
				return;
			}
		}
		const arrWb = [].concat(...results.map(x => x.arrWb));
		const arrName = [].concat(...results.map(x => x.arrName));
		this.zipFileAsynchronous(arrWb, arrName);
		this.loadingService.hideLoading();
	}

	private arrayToChunk<T = any>(array: T[], chunkSize: number = 5): T[][] {
		const result = [];
		for (let i = 0; i < array.length; i += chunkSize) {
			result.push(array.slice(i, i + chunkSize));
		}
		return result;
	}

	private createExcelWorkbook(conditions: exportDataContion[], dataExport: any[]) {
		let arrName = [];
		let arrWb = [];
		if (dataExport && dataExport.length > 0) {
			for (const condition of conditions) {
				let fileName = `${condition.syain}_Skills.xlsx`
				let workbook = this.excelClientService.createWorkBook();
				let detailSyain = dataExport.find(x => { return x.emplInfo.syain == condition.syain });
				if (detailSyain) {
					for (const mdl of condition.model) {
						let detailsModels = detailSyain.dataDetailList.filter(x => { return x.mdlcd == mdl.mdlcd });
						let sheetName = mdl.mdlnm;
						let worksheet = this.excelClientService.createSheetgridLines(workbook, sheetName);
						this.processExportExcel(worksheet, detailSyain.emplInfo, detailsModels);
					}
				}
				arrName.push(fileName);
				arrWb.push(this.createBlobWb(workbook));
			}
		}
		return { arrName, arrWb };
	}

	private zipFileAsynchronous(arrWb: Blob[], arrName: string[]) {
		this.zipFileAndDownload(arrWb, arrName, `${this.busyo}.zip`);
		this.modelListIsChecked = null;
	}

	processExportExcel(worksheet, info, item) {

		this.excelClientService.createTemplate(worksheet, SkillInputTemplate);
		this.setColWidth(worksheet)

		const cellB1 = worksheet.getCell('B1')
		cellB1.value = info.syain.toString();
		this.setStyleCell(cellB1)

		const cellD1 = worksheet.getCell('D1')
		cellD1.value = info.usrnm;
		this.setStyleCell(cellD1)

		const cellF1 = worksheet.getCell('F1')
		cellF1.value = info.department;
		this.setStyleCell(cellF1)

		const cellB2 = worksheet.getCell('B2')
		cellB2.value = info.psnm;
		this.setStyleCell(cellB2)

		const cellD2 = worksheet.getCell('D2')
		cellD2.value = info.busyomei;
		this.setStyleCell(cellD2)

		const cellF2 = worksheet.getCell('F2')
		cellF2.value = info.busyomei2;
		this.setStyleCell(cellF2)

		const cellB3 = worksheet.getCell('B3')
		cellB3.value = new Date().toLocaleDateString('en-ZA');
		this.setStyleCell(cellB3)

		const cellO1 = worksheet.getCell('O1')
		cellO1.value = this.translateService.getDefaultLang().toUpperCase()

		let startRow = 8
		for (let i = 0; i < item.length; i++, startRow++) {
			let startColumn = 1;
			let col = ["lcnm", "clsnm", "mdlnm", "beginLv", "nowLv", "wrknm", "ptnm", "sklnm", "skldetail", "required", "init", "tgt", "rst", "trng", "vrTrng", "countManual", "sklcd"];
			for (let k = 0; k < col.length; k++) {
				const row = worksheet.getRow(startRow);
				row.getCell(k + 1).value = (item[i][col[k]] == null ? "" : item[i][col[k]].toString());
				this.setStyleCell(row.getCell(k + 1))
			}

		}
		// return workbook;
		//this.excelClientService.saveWorkbook(workbook,filename);
	}


	// writeDataToSheet(worksheet){
	// 	worksheet.getCell('B1').value = dataExport.emplInfo.syain
	// }
	setStyleCell(cell) {
		cell.border = {
			top: { style: 'thin', color: { argb: '000000' } },
			left: { style: 'thin', color: { argb: '000000' } },
			bottom: { style: 'thin', color: { argb: '000000' } },
			right: { style: 'thin', color: { argb: '000000' } }
		};
	}

	setColWidth(worksheet) {
		[15, 15, 15, 15, 15, 25, 15, 15, 20, 15, 15, 15, 15, 15, 15, 15, 15].map((x, ind) => { worksheet.getColumn(ind + 1).width = x; })
	}


	clearAll() {
		this.notifyGrid = JSON.parse(JSON.stringify(this.notifyGridCLone));
		this.resultGrid.setData(this.notifyGrid.emplInfos);
		let headerEl: any = document.querySelectorAll('.cbheader');
		for (let i = 0; i < headerEl.length; i++) {
			headerEl[i].checked = false;
		}
		//headerEl.forEach(el => el.checked = "false");
		this.resultGrid.gridApi.redrawRows();
		//headerEl.checked = true
		this["setDisabled"]();
	}

	checkAllModel() {
		for (let i = 0; i < this.notifyGrid.emplInfos.length; i++) {
			for (let j = 0; j < this.notifyGrid.mdls.length; j++) {
				this.notifyGrid.emplInfos[i]["cbmodel" + j] = true;
				this.notifyGrid.emplInfos[i].syaincb = true
			}
		}

		let headerEl: any = document.querySelectorAll('.cbheader');
		for (let i = 0; i < headerEl.length; i++) {
			headerEl[i].checked = true;
		}
		//headerEl.forEach(el => el.checked = "true");
		//headerEl.checked = true
		this.resultGrid.gridApi.redrawRows();
		this["setDisabled"]();
	}

	@HostListener('document:change', ['$event.target'])
	cbheadercheck($e: any) {
		if ($e.className == "cbheader") {
			let col = $e.getAttribute("id");
			this.checkIsChecked(col, $e.checked)
		}
	}

	checkIsChecked(col, check) {
		for (let j = 0; j < this.notifyGrid.emplInfos.length; j++) {
			this.notifyGrid.emplInfos[j][col] = check;
			if (check) {
				this.notifyGrid.emplInfos[j].syaincb = true;
			} else {
				let isCheck = false;
				for (let i = 0; i < this.cbKeys.length; i++) {
					if (this.notifyGrid.emplInfos[j][this.cbKeys[i]] == true) {
						isCheck = true;
						break;
					}
				}
				this.notifyGrid.emplInfos[j].syaincb = isCheck;
			}
		}
		this.resultGrid.gridApi.redrawRows();
		this.setDisabled();
	}

	extractUniqueKey(data: object[], key: string, join?: string) {
		if (data.length > 0) {
			let res = data.map((x: any) => x[key]).filter((v, i, a) => a.indexOf(v) === i);
			if (join != null) {
				return (res || []).join(join);
			}
			return res;
		}
		return data;
	}

	public zipFileAndDownload(arrBlob: Blob[], arrFileName: string[], zipName: string) {
		var zip = new JSZip();
		for (let i = 0; i < arrBlob.length; i++) {
			const blob = arrBlob[i];
			const fileName = arrFileName[i];
			zip.file(fileName, blob, { base64: true });
		}
		zip.generateAsync({ type: "blob" }).then(function (img) {
			// see FileSaver.js
			FileSaver.saveAs(img, zipName);
		});
	}

	async createBlobWb(workbook) {
		// fileName = `${fileName}`
		let uint8Array = await workbook.xlsx.writeBuffer()
		return new Blob([uint8Array], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
	}

	async import() {
		this.loadingService.showLoading();
		this.setDataAfterImported();
		let res = await this.service.importData(this.dataImport, this.year);
		if (res.data.fileNameFail && res.data.fileNameFail.length > 0) {
			res.data.fileNameFail.forEach(value => {
				this.listFileNameError.add(value);
			});
		}
		this.listErrorInfo = this.listErrorInfo.concat(res.data.listErrorInfo);
		this.listFileNameSuccess = res.data.fileNameSucces;
		let mess: any = this.getMessageError();
		if (mess != null && mess != "") {
			const component = this.messageService
				.openReturnComponent();
			component.open(
				this.translateService.instant(
					"collaboFramework.collaboDialogTitle.notification"
				),
				mess,
				MessageDialogType.exportLogOk,
				//icon
			).subscribe(x => (x === DialogResultType.exportLogOk) ? this.exportTxt() : null);
			component.onAfterViewInit.subscribe(x => {
				if (x) {
					const content: Element = component.dialog.myElement.querySelectorAll(".modal-content")[0];
					content.classList.add("import-error-dialog");
				}
			})
		}
		this.dataImport = [];
		this.loadingService.hideLoading();
	}

	//エラーTXTの設定
	exportTxt() {
		let csvContent = "data:text/txt;charset=utf-8,";
		const message = this.getMessageErrortxt();
		if (!message) return;
		let arr = [];
		arr.push("==================================================");
		arr.push(message);
		arr.push("==================================================");
		arr = arr.concat(this.listErrorInfo);
		const dataRow = arr.join("\n");
		let fileName = "エラー.txt"
		if (navigator["msSaveOrOpenBlob"]) {
			var blob = new Blob([dataRow], { type: "text/csv;charset=utf-8;" });
			navigator["msSaveOrOpenBlob"](blob, fileName);
		} else {
			csvContent += dataRow;
			var encodedUri = encodeURI(csvContent);
			var link = document.createElement("a");
			link.setAttribute("href", encodedUri);
			link.setAttribute("download", fileName);
			document.body.appendChild(link);
			link.click();
		}
	}

	getMessageErrortxt() {
		let arr = [];
		if (this.listFileNameSuccess.length > 0) {
			const start = '\t◆ ' + this.translateService.instant('manage.exceluse.label.countSuccess')
				+ ': ' + this.listFileNameSuccess.length + '/' + this.countFile;
			arr.push(start);
			arr = arr.concat(this.listFileNameSuccess);
		}
		if (this.listFileNameError.size > 0) {
			const start = '◆ ' + this.translateService.instant('manage.exceluse.label.countError')
				+ ': ' + this.listFileNameError.size + '/' + this.countFile;
			arr.push(start);
			arr = arr.concat(Array.from(this.listFileNameError));
		}

		return arr.join("\n\t");
	}

	async onSelectFile(e) {
		this.dataImport = [];
		this.arrayFile = [];
		this.listErrorInfo = [];
		this.listFileNameSuccess = [];
		if (e.target.files[0]) {
			if (!this.checkExtFile(e.target.files[0])) {
				e.target.value = null;
			}
			else {
				this.isImported = true;
				this.fileUpload = e.target.files[0];
				this.fileName = e.target.files[0].name;
				const split = this.fileName.split('.');
				this.fileExt = split[split.length - 1];
				if (this.fileExt == 'zip') {
					this.readFileZip(this.fileUpload, (zip) => {
						this.processZip(zip)
					});
				}
				else {
					this.countFile = 1;
					this.arrayFile.push({ file: this.fileUpload, name: this.fileName })
					await this.readExcel();
					await this.import();
				}
			}
			e.target.value = null;
		}
	}

	checkExtFile(file) {
		if (new RegExp("^.*.(xlsx|xls|xlsm|zip)$").test(file.name) == false) {
			this.messageService
				.open(
					this.translateService.instant(
						"error.error"
					),
					this.translateService.instant(
						"message.K006"
					),
					0,
					4
				)
			return false;
		}
		return true
	}

	readFileZip(fileZip, callBack = null) {
		var reader = new FileReader();
		reader.onload = (ev) => {
			JSZip.loadAsync(ev.target.result).then((zip) => {
				if (callBack) {
					callBack(zip)
				}
			}).catch((err) => {
				console.error("Failed to open", fileZip.name, " as ZIP file");
			})
		};
		reader.onerror = (err) => {
			console.error("Failed to read file", err);
		}
		reader.readAsArrayBuffer(fileZip);
	}

	async processZip(zip) {
		this.arrayFile = [];
		let keys = Object.keys(zip.files);
		if (keys) {
			this.countFile = 0;
			for (let i = 0; i < keys.length; i++) {
				if (new RegExp("^.*.(xlsx|xls|xlsm|zip)$").test(keys[i])) {
					let bolb = await zip.file(keys[i]).async("blob")
					this.arrayFile.push({ file: bolb, name: keys[i] });
					this.countFile += 1;
				}
			}
			await this.readExcel();
			await this.import();
		}
	}

	// async readExcel(file,fileName)
	async readExcel() {
		this.clearAll();
		this.setErrorInfoToEmpty();
		for (let k = 0; k < this.arrayFile.length; k++) {
			let dataItem: dataImport = new dataImport;
			let mdls: string[] = [];
			const splitPath = this.arrayFile[k].name.split(/[/]/);
			let syain = this.arrayFile[k].name.split(/[_]/);
			if (splitPath && splitPath.length > 0) {
				syain = splitPath[splitPath.length - 1].split(/[_]/);
			}
			dataItem.fileName = this.arrayFile[k].name;
			dataItem.syain = syain[0];
			const workbook = new Excel.Workbook();
			const arryBuffer = await new Response(this.arrayFile[k].file).arrayBuffer();
			await workbook.xlsx.load(arryBuffer);
			// arryBuffer.then( (data) =>{
			//   workbook.xlsx.load(data)
			// 	.then( async () => {

			for (let j = 1; j < workbook["_worksheets"].length; j++) {
				let sheet = workbook["_worksheets"][j];
				let detailList: dataDetailImport[] = [];
				if (sheet == undefined) {
					let format = '「ファイル名：XXX」：ファイルフォーマットが最新ではありません。Excel出力から入手した最新フォーマットに入力後、再度アップロードを行ってください。';
					let messErr = format.replace('XXX', dataItem.fileName);
					this.listErrorInfo.push(messErr);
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

				//validate template
				// validate LC Header Name
				const row6 = sheet.getRow(6);
				const getLcHeaderName = this.getCellValue(1, row6, false)

				// validate UserId
				const row1 = sheet.getRow(1);
				const getUserId = this.getCellValue(2, row1, false)

				// validate version
				const getVersion = this.getCellValue(15, row1, false)
				if (this.translateService.getDefaultLang() != null && this.translateService.getDefaultLang().toUpperCase() != getVersion) {
					// this.messageService
					// 	.open(
					// 		this.translateService.instant(
					// 			"error.error"
					// 		),
					// 		this.translateService.instant(
					// 			"message.K007"
					// 		),
					// 		0,
					// 		4
					// 	)
					let format = '「ファイル名：XXX、シート名：YYY」：ファイルフォーマットが最新ではありません。Excel出力から入手した最新フォーマットに入力後、再度アップロードを行ってください。';
					let messErr = format.replace('XXX', dataItem.fileName).replace('YYY', sheet.name);
					this.listErrorInfo.push(messErr);
					this.listFileNameError.add(dataItem.fileName);

					break;
				}
				else if (!getLcHeaderName || (!getUserId || (getUserId != null && getUserId != dataItem.syain))) {
					// this.messageService
					// 	.open(
					// 		this.translateService.instant(
					// 			"error.error"
					// 		),
					// 		this.translateService.instant(
					// 			"error.systemError"
					// 		),
					// 		0,
					// 		4
					// 	)
					let format = '「ファイル名：XXX、シート名：YYY」：ファイル名と社員が異なっています。';
					let messErr = format.replace('XXX', dataItem.fileName).replace('YYY', sheet.name);
					this.listErrorInfo.push(messErr);
					this.listFileNameError.add(dataItem.fileName);
					break;
				}
				else {
					const listErrorInfoTemp = [];
					let fileName = "";
					let sheetName = "";
					for (let i = 8; i <= sheet.rowCount; i++) {
						const row = sheet.getRow(i);
						const getLcName = this.getCellValue(1, row, false)
						if (!getLcName) {
							let format = '\t「ファイル名：XXX、シート名：YYY、AAA行目」：L/C入力がありません。';
							let messErr = format.replace('XXX', dataItem.fileName).replace('YYY', sheet.name).replace('AAA', i.toString());
							fileName = dataItem.fileName;
							sheetName = sheet.name;
							listErrorInfoTemp.push(messErr);
							this.listFileNameError.add(dataItem.fileName);
							break;
						}
						let init = this.getCellValue(11, row, false);
						init = init == '1' ? '1' : '0'
						let tgt = this.getCellValue(12, row, false);
						tgt = tgt == '1' ? '1' : '0'
						let rst = this.getCellValue(13, row, false);
						rst = rst == '1' ? '1' : '0'
						let trng = this.getCellValue(14, row, false);
						trng = trng == '1' ? '1' : '0'
						let vrTrng = this.getCellValue(15, row, false);
						vrTrng = vrTrng == '1' ? '1' : '0'
						let item: dataDetailImport = {
							sheetName: sheet.name,
							lcName: this.getCellValue(1, row, false),
							clsName: this.getCellValue(2, row, false),
							mdlName: this.getCellValue(3, row, false),
							init,
							tgt,
							rst,
							trng,
							vrTrng,
							skillCode: this.getCellValue(17, row, false),
						}
						detailList.push(item)
					}

					if (listErrorInfoTemp.length != 0) {
						const format = "「ファイル名：XXX、シート名：YYY」エラー行数：　AAA件";
						const message = format.replace("XXX", fileName).replace("YYY", sheetName).replace("AAA", listErrorInfoTemp.length.toString());
						this.listErrorInfo.push(message);
						this.listErrorInfo = this.listErrorInfo.concat(listErrorInfoTemp);
					} else {
						dataItem.detail.push(detailList);
						mdls.push(sheet.name);
					}
				}
			}

			this.getImportedDataInfo(dataItem.syain, mdls);

			this.dataImport.push(dataItem);
		}
		//await this.import();
		this.arrayFile = [];
	}

	getCellValue(columnIndex, row, isDate) {
		let cellValue;
		if (row.getCell(columnIndex).value == null) {
			cellValue = "";
		} else {
			if (typeof (row.getCell(columnIndex).value) === 'object') {
				cellValue = row.getCell(columnIndex).value.text;

			} else {
				cellValue = row.getCell(columnIndex).value.toString();
			}
		}
		if (isDate == true) {
			cellValue = moment(cellValue).format('YYYYMMDD')
		}
		return cellValue
	}

	getMessageError() {
		let message = ""
		if (this.listFileNameSuccess.length > 0) {
			message += '<div style="font-size: 15px; margin-bottom: 8px;text-align:left" >' + this.translateService.instant('message.K012') + '</div>'
			message += '<div style="display:flex">'
			message += '<li class="custom-success">'
				+ '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="29"  fill="white" viewBox="0 0 24 24"><path d="M9 21.035l-9-8.638 2.791-2.87 6.156 5.874 12.21-12.436 2.843 2.817z"/></svg>'
				+ '</li>';
			message += '<div>';
			message += '<div style="font-size: 15px;text-align:left">'
			message += '◆ ' + this.translateService.instant('manage.exceluse.label.countSuccess')
				+ ': ' + this.listFileNameSuccess.length + '/' + this.countFile;
			message += '</div>';
			message += ' <div style="width: 300px;max-height: 100px;overflow: hidden;overflow-y: auto;">';
			// + '</div>'
			for (let i = 0; i < this.listFileNameSuccess.length; i++) {
				message += '<span style="text-align:left;display:block;width:100%">' + this.listFileNameSuccess[i] + '</span>';
			}
			message += '</div>';
			message += '</div>';
			message += '</div>';
		}
		if (this.listFileNameError.size > 0) {
			message += '<div style="display:flex">';
			message += '<li class="custom-error">';
			message += '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="29" viewBox="0 0 24 24" fill="white" style="position: absolute;left: 5px;size: 11px;"><path d="M24 20.188l-8.315-8.209 8.2-8.282-3.697-3.697-8.212 8.318-8.31-8.203-3.666 3.666 8.321 8.24-8.206 8.313 3.666 3.666 8.237-8.318 8.285 8.203z"/></svg>';
			message += '</li>'
			message += '<div>';
			message += '<div style="font-size: 15px;text-align:left">' + '◆ ' + this.translateService.instant('manage.exceluse.label.countError')
				+ ': ' + this.listFileNameError.size + '/' + this.countFile + '</div>';

			message += ' <div class="error-content" style="width: 300px;max-height: 100px;overflow: hidden;overflow-y: auto;">'
			// + '</div>'
			this.listFileNameError.forEach(value => {
				message += '<span style="text-align:left;display:block;width:100%">' + value + '</span>';
			})
			// for (let i = 0; i < this.listFileNameError.size; i++) {
			// 	message += '<span style="text-align:left;display:block;width:100%">' + this.listFileNameError[i] + '</span>';
			// }
			if (this.listErrorInfo.length > 0) {
				message += '<span style="text-align:left;display:block;width:100%">==================================================</span>';
				this.listErrorInfo.forEach(value => {
					message += '<span style="text-align:left;display:block;width:100%">' + value + '</span>';
				})
				message += '<span style="text-align:left;display:block;width:100%">==================================================</span>';
			}
			message += '</div>';
			message += '</div>';
			message += '</div>';
		}
		if (message != null && message != "") {
			return this._sanitizer.bypassSecurityTrustHtml(message);
		}
		return message;

	}

	public setDisabled() {
		if (!this.notifyGrid) return;
		const selectedRows = this.notifyGrid.emplInfos.filter(x => x.syaincb == true);
		if (selectedRows.length == 0 || selectedRows.length > this.importedDataInfo.length) {
			this._isDisabled = true
			return;
		}
		let count = 0;
		for (let i = 0; i < selectedRows.length; i++) {
			const dataFromExcel = this.importedDataInfo.find(data => data.syain == selectedRows[i].syain);
			if (!dataFromExcel) {
				count++;
				continue;
			};
			const modelsFromExcel = dataFromExcel.model.map(model => model.mdlnm);
			let modelsFromRow = [];
			for (let j = 0; j < this.notifyGrid.mdls.length; j++) {
				if (selectedRows[i][`cbmodel${j}`]) modelsFromRow.push(selectedRows[i][`model${j}`])
			}
			if (modelsFromRow.length > modelsFromExcel.length) {
				this._isDisabled = true
				return;
			};
			for (let index = 0; index < modelsFromRow.length; index++) {
				if (!modelsFromExcel.includes(modelsFromRow[index])) {
					this._isDisabled = true;
					return;
				} else {
					let isImportedDataCheck = dataFromExcel.model.filter(model => model.mdlnm == modelsFromRow[index]);
					if (isImportedDataCheck[0].isImported) {
						this._isDisabled = true;
						return;
					}
				}

			}
		}
		if (count == selectedRows.length) {
			this._isDisabled = true;
			return;
		}
		this.isSelected = true;
		this._isDisabled = !this.isSelected || !this.data;
	}

	get isDisabled() {
		return this._isDisabled;
	}

	set isDisabled(value) {
		this._isDisabled = value
	}

	public async onApprove() {
		this.modelsForm.evaluate = this.data;
		this.modelsForm.year = this.year;
		this.modelsForm.lang = this.translate.getDefaultLang();
		this.modelsForm.usrId = this.global.usrId;
		this.modelsForm.userModelData = this.notifyGrid.emplInfos.filter(x => x.syaincb == true)?.map(x => {
			let data = new exportDataContion();
			data.model = [];
			data.syain = x.syain;
			for (let index = 0; index < this.notifyGrid.mdls.length; index++) {
				if (x[`cbmodel${index}`]) {
					const model = this.notifyGrid.mdls[index];
					let copy = new mdlObj();
					copy.mdlcd = model.mdlCd;
					copy.mdlnm = model.mdlnm;
					data.model.push(copy);
				}
			}
			return data;
		})
		try {
			const res = await this.service.approveModelsForm(this.modelsForm);
			if (!res.errorCode) {
				this.modelsForm.userModelData.forEach(modelData => {
					let models = this.importedDataInfo.find(data => data.syain == modelData.syain);
					let mdlnms = modelData.model.map(model => model.mdlnm);
					models.model.forEach(mdl => {
						if (mdlnms.includes(mdl.mdlnm)) mdl.isImported = true;
					})
				});
				this._isDisabled = true;
				this.messageService
					.open(
						this.translateService.instant("collaboFramework.collaboDialogTitle.notification"),
						this.translateService.instant("message.I008"),
						0,
						1
					)
			}
		} catch (error) {
			console.error(error);
			this.loadingService.hideLoading();
			this.errorService.showBackEndError(error);
		} finally {
			this.loadingService.hideLoading();
		}
	}

	public onChangeEval(event) {
		this.setDisabled();
	}

	private getImportedDataInfo(usrId: string, mdls: string[]) {
		let importedData = this.notifyGrid.emplInfos.find(employ => employ.syain == usrId);
		if (!importedData) return;
		importedData.syaincb = true;
		let importedEmployInfor = new exportDataContion();
		importedEmployInfor.syain = usrId;
		for (let index = 0; index < this.notifyGrid.mdls.length; index++) {
			const isIncluded = mdls.includes(this.notifyGrid.mdls[index].mdlnm);
			if (isIncluded) {
				const model = this.notifyGrid.mdls[index];
				let copy = new mdlObj();
				copy.mdlcd = model.mdlCd;
				copy.mdlnm = model.mdlnm;
				importedEmployInfor.model.push(copy);
				importedData[`cbmodel${index}`] = true;
			} else {
				importedData[`cbmodel${index}`] = false;
			}
		}
		this.importedDataInfo = this.importedDataInfo.filter(data => data.syain != usrId);
		this.importedDataInfo.push(importedEmployInfor);
	}

	private async setDataAfterImported() {
		await this.resultGrid.gridApi.redrawRows();
		this.$chance.next();
	}

	private setErrorInfoToEmpty() {
		this.listErrorInfo = [];
		this.listFileNameError.clear();
	}

	public translateLangPeriod(year: any): string {
		return this.translateService.instant("exportAndImportSetSkill.curPerfiscalYearEnded").replace("{0}", year);
	}
}

type CSG01Data = { lc_cd: string, cls_cd: string, mdl_cd: string }

interface errorInfo {
	fileName: string,
	sheetName: string,
	row: number,
	error: string
}