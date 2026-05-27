
import {finalize, take} from 'rxjs/operators';
import {
	Component,
	ViewChild,
	ElementRef,
	Output,
	EventEmitter,
} from "@angular/core";
import {
	DialogCore,
	CollaboGridComponent,
	AttachmentContentComponent,
} from "@cfw/ui";
import { ColDef } from "ag-grid";
import { TranslateService } from "@ngx-translate/core";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ManualManageService } from "@app/services/manual-manage.service";
import { ManualRow } from "@app/data/manual-manage/manual-row";
import { ErrorService } from "@app/services/error.service";
import { MessageService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { ManualRegis } from "@app/data/manual-manage/manual-resiger";
import { ManualData } from "./ManualData";


@Component({
	selector: "app-manual-manage",
	templateUrl: "./manual-manage.component.html",
	styleUrls: ["./manual-manage.component.css"],
})
export class ManualManageDialogComponent extends DialogCore {
	@ViewChild("fileGrid") fileGrid: CollaboGridComponent;
	@ViewChild("attach") attachmentComponent: AttachmentContentComponent;

	@Output() onEmitClose: EventEmitter<void> = new EventEmitter();


	isUpdate: boolean = false;

	private element: HTMLElement;

	/** 画面を編集モードで開くか */
	isEditMode: boolean = false;

	private skillCode: number = -1;
	private dspLang: string = "";

	columnDefs: ColDef[] = [];

	fileList: ManualRow[] = [];

	selectedRow: ManualRow = undefined;
	manualRegis: ManualRegis = new ManualRegis;

	/** 使用可能拡張子一覧 */
	canExtention: string[] = [
		".pdf",
		".doc",
		".docx",
		".docm",
		".xls",
		".xlsx",
		".xlsm",
		".ppt",
		".pptx",
		".pptm",
	];
	canExtentionAccept =
		".pdf,.doc,.docx,.docm,.xls,.xlsx,.xlsm,.ppt,.pptx,.pptm,";

	isShowExtendErrMsg: boolean = false;

	/** headerの表示項目 */
	headerData = {
		name: "",
		lang: "",
	};

	constructor(
		private translateService: TranslateService,
		private loadingService: LoadingManageService,
		private manualManageService: ManualManageService,
		private errorService: ErrorService,
		private elementRef: ElementRef,
		private messageService: MessageService,
		private userService: UserService,
		private translate: TranslateService,
		private manualData : ManualData
		
	) {
		super();
	}

	ngOnInit() {
		this.setColDef();
		this.element = this.elementRef.nativeElement;
		this.isUpdate = false;
		
	}

	ngAfterViewInit() {
		super.ngAfterViewInit();
		this.getFileList();
	}

	setDialogParams(
		isEdit: boolean,
		skillCode: number,
		skillName: string,
		lang: string
	) {
		this.isEditMode = isEdit;
		this.skillCode = skillCode;
		this.headerData.name = skillName;
		this.dspLang = lang;
		const langList = this.translateService.instant("languages");
		if (!!langList) {
			if (!!langList[this.dspLang]) {
				this.headerData.lang = langList[this.dspLang];
			}
		}
	}

	/** ファイルリスト取得 */
	getFileList() {
		this.loadingService.showLoading();
		this.manualManageService
			.getFileList(this.skillCode.toString(), this.dspLang).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.selectedRow = undefined;
					this.fileList = [];
					if(x){
						if(this.manualData.removeManual != []){
							x.map(e=>{
								let index = this.manualData.removeManual.findIndex(q=>q.manualSeq == e.manualSeq && q.lang == this.dspLang);
								if(index < 0){
									this.fileList.push(e);
								}
							});
						}
						else{
							this.fileList = x;
						}
					}

					let i = 1;
					this.fileList.map(xx=>{
						xx.lang = this.dspLang;
						xx.no = i++;
					});
					
					this.manualData.registerManual.map(e=>{
						if(e.lang == this.dspLang){
							e.no = i++;
							this.fileList.push(e);
						}
					})

					if (!!this.fileGrid) {
						this.fileGrid.setData(this.fileList);
						this.fileGrid.gridApi.sizeColumnsToFit();
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	/** カラム設定 */
	setColDef() {
		this.columnDefs = [
			{
				headerName: this.translateService.instant(
					"dialogs.manualManage.fileGrid.no"
				),
				field: "no",
				width: 50,
				suppressMovable: true,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.manualManage.fileGrid.manualName"
				),
				field: "manualName",
				tooltipField: "manualName",
				width: 200,
				suppressMovable: true,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.manualManage.fileGrid.manualUrl"
				),
				field: "manualUrl",
				tooltipField: "manualUrl",
				width: 200,
				suppressMovable: true,
				cellRenderer: (params) => {
					let a = document.createElement('a')
					a.textContent = params.value
					a.addEventListener('click', ($event) => {
						$event.preventDefault()
						a.setAttribute("href",params.value)
						window.open(params.value,"_blank","noopener noreferrer")
                    })
					//return '<a>'+ params.value +'</a>'
					return a;
				}
			},
			{
				headerName: this.translateService.instant(
					"dialogs.manualManage.fileGrid.dyset"
				),
				field: "dyset",
				tooltipField: "dyset",
				width: 80,
				suppressMovable: true,
			},
		];
	}

	// isSelectedFile(): boolean {
	// 	if (!!this.attachmentComponent) {
	// 		if (!!this.attachmentComponent.editingAttachment) {
	// 			return !!this.attachmentComponent.editingAttachment.fileElement;
	// 		}
	// 	}
	// 	return false;
	// }

	/** gridRow選択Event */
	onSelectedRow(ev: ManualRow) {
		this.selectedRow = ev;
	}

	/** ファイルダウンロードする */
	//fileDownload(fileSeq: string, filename: string) {
	
	//	this.loadingService.showLoading();
		// if(this.checkURL(filename) == true){
		// 	this.manualManageService
		// 	.downloadVideo(this.skillCode.toString(), this.dspLang, fileSeq)
		// 	.take(1)
		// 	.finally(() => {
		// 		this.loadingService.hideLoading();
		// 	})
		// 	.subscribe(
		// 		(x) => {
		// 			if (window.navigator["msSaveBlob"]) {
		// 				window.navigator["msSaveBlob"](x, filename);
		// 			} else {
		// 				let url = window.URL.createObjectURL(x);
		// 				const link: HTMLAnchorElement = this.element.querySelector(
		// 					"#fileDonwload"
		// 				) as HTMLAnchorElement;
		// 				link.href = url;
		// 				link.download = filename;
		// 				link.click();
		// 			}
		// 		},
		// 		(error) => {
		// 			console.error(error);
		// 			this.loadingService.hideLoading();
		// 			this.errorService.showBackEndError(error);
		// 		}
		// 	);
		// }else{
	// 		this.manualManageService
	// 		.downloadFile(this.skillCode.toString(), this.dspLang, fileSeq)
	// 		.take(1)
	// 		.finally(() => {
	// 			this.loadingService.hideLoading();
	// 		})
	// 		.subscribe(
	// 			(x) => {
	// 				if (window.navigator["msSaveBlob"]) {
	// 					window.navigator["msSaveBlob"](x, filename);
	// 				} else {
	// 					let url = window.URL.createObjectURL(x);
	// 					const link: HTMLAnchorElement = this.element.querySelector(
	// 						"#fileDonwload"
	// 					) as HTMLAnchorElement;
	// 					link.href = url;
	// 					link.download = filename;
	// 					link.click();
	// 				}
	// 			},
	// 			(error) => {
	// 				console.error(error);
	// 				this.loadingService.hideLoading();
	// 				this.errorService.showBackEndError(error);
	// 			}
	// 		);
	// 	//}
		
	// }

	/** 拡張子を取得 */
	// getFileExtension(ext: string): string {
	// 	return ext.lastIndexOf(".") != -1
	// 		? ext.slice(ext.lastIndexOf("."))
	// 		: "";
	// }

	/** 新しくドラッグ＆ドロップされたファイルはExcelファイル？ */
	// evalAttachExtension(attach: string) {
	// 	if (
	// 		this.canExtention.indexOf(
	// 			this.getFileExtension(attach).toLowerCase()
	// 		) == -1
	// 	) {
	// 		this.isShowExtendErrMsg = true;
	// 		this.messageService.open(
	// 			this.translateService.instant("error.error"),
	// 			this.translateService.instant("message.K006"),
	// 			0,
	// 			4
	// 		);
	// 	} else {
	// 		this.isShowExtendErrMsg = false;
	// 	}
	// }



	/** ファイルアップロード */
	uploadFile() {
		// if (
		// 	this.validate()
		// ) {
			//const attachment = this.attachmentComponent.editingAttachment;

			let manualRegis: ManualRow = { 
					manualName: this.manualRegis.manualName,
					manualUrl: this.manualRegis.manualUrl,			
					manualSeq: null,
					no : this.fileList.length + 1,
					lang: this.dspLang,
					dyset: null		
				}			 
			//this.manualData.registerManual = [manualRegisList]
			this.manualData.registerManual.push(manualRegis);
			this.fileList.push(manualRegis);
			this.fileGrid.setData(this.fileList);	
			this.manualRegis.manualName = null;
			this.manualRegis.manualUrl = null;


			// let inputFileFormData = new FormData();
			// inputFileFormData.append("manualName", this.manualRegis.manualName);
			// inputFileFormData.append("manualUrl", this.manualRegis.manualUrl);
			// inputFileFormData.append("skillCode", this.skillCode.toString());
			// inputFileFormData.append("lang", this.dspLang);
			// inputFileFormData.append("userId", this.userService.userId);

			// this.loadingService.showLoading();
			// this.manualManageService
			// 	.uploadFile(inputFileFormData)
			// 	.take(1)
			// 	.finally(() => {
			// 		// if (!!this.attachmentComponent) {
			// 		// 	this.attachmentComponent.resetInputForm(null);
			// 		// }
			// 		this.loadingService.hideLoading();
			// 	})
			// 	.subscribe(
			// 		(x) => {
			// 			this.isUpdate = true;
			// 			this.selectedRow = undefined;
			// 			this.fileList = x;
			// 			if (!!this.fileGrid) {
			// 				this.fileGrid.gridApi.sizeColumnsToFit();
			// 				this.fileGrid.setData(this.fileList);
			// 			}
			// 		},
			// 		(error) => {
			// 			console.error(error);
			// 			this.loadingService.hideLoading();
			// 			this.errorService.showBackEndError(error);
			// 		}
			// 	);
		// // }
	}

	onClickDelete() {
		if(!!this.selectedRow){
			let selectedData = this.fileGrid.gridOptions.api.getSelectedRows();
			//console.log('arrREgits',this.manualData.registerManual)
			//console.log("filelist", this.fileList)
			if(selectedData[0].manualSeq != null){
				this.manualData.removeManual.push(selectedData[0]);
			} 
			else{
				let index = this.manualData.registerManual.findIndex(q=>q.no == selectedData[0].no);
				//this.manualData.registerManual = this.manualData.registerManual.splice(index+1);
				this.manualData.registerManual.splice(index,1);
			}
			let indexList = this.fileList.findIndex(q=>q.no == selectedData[0].no);
			//this.fileList = this.fileList.splice(indexList+1);
			this.fileList.splice(indexList,1);
			let i = 1;
			this.fileList.map(e=>{
				e.no = i++;
			});

			this.fileGrid.setData(this.fileList);
		}

		// if (!!this.selectedRow) {
		// 	this.messageService
		// 		.open(
		// 			this.translateService.instant(
		// 				"dialogs.manualManage.delete"
		// 			),
		// 			this.translateService.instant("message.Q003"),
		// 			1,
		// 			2
		// 		)
		// 		.take(1)
		// 		.subscribe((x) => {
		// 			if (x == 0) {
		// 				this.loadingService.showLoading();
		// 				this.manualManageService
		// 					.deleteFile(
		// 						this.skillCode.toString(),
		// 						this.dspLang,
		// 						this.selectedRow.manualSeq.toString()
		// 					)
		// 					.take(1)
		// 					.finally(() => {
		// 						this.loadingService.hideLoading();
		// 					})
		// 					.subscribe(
		// 						(x) => {
		// 							this.isUpdate = true;
		// 							this.selectedRow = undefined;
		// 							this.fileList = x;
		// 							if (!!this.fileGrid) {
		// 								this.fileGrid.gridApi.sizeColumnsToFit();
		// 								this.fileGrid.setData(this.fileList);
		// 							}
		// 						},
		// 						(error) => {
		// 							console.error(error);
		// 							this.loadingService.hideLoading();
		// 							this.errorService.showBackEndError(error);
		// 						}
		// 					);
		// 			}
		// 		});
		// }
	}

	/** 閉じるボタン*/
	onClose() {
		
		if (!!this.isUpdate) {
			this.onEmitClose.emit();
		}
		super.hide();
		super.ngOnDestroy();
	}

}
