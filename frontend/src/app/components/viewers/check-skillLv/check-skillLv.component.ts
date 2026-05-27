
import {finalize, take} from 'rxjs/operators';
import { Component, OnInit, Input, ViewContainerRef, NgZone, ViewChild, ElementRef } from '@angular/core';
import { EventService, FrameSelectChangeEventData, FrameSizeChangeEventData, TabMoveEventData } from "@cfw/event";
import { TranslateService } from "@ngx-translate/core";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { saveDownloadFile } from "@cfw/datas";
import { ErrorService } from "@app/services/error.service";
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { Mst } from "@app/data/mst";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス

import { checkSkillLvService } from "@app/services/check-skillLv.service";
import { checkSkillLvSearchCondition } from "@app/data/check-skillLv/check-skillLv-search-condition";
import { checkSkillLvGridData } from "@app/data/check-skillLv/check-skillLv-grid-data.model";


import { checkSkillLvSearchComponent } from '@app/components/contents/check-skillLv/check-skillLv-search/check-skillLv-search.component';
import { HttpHeaders } from '@angular/common/http';
import { ExcelClientService } from '@app/components/exportExcelJS/excelClient/excelClient';

@Component({
	selector: 'check-skillLv',
	templateUrl: './check-skillLv.component.html',
	styleUrls: ["./check-skillLv.component.css"]
})

export class checkSkillLvComponent {

/*************************** 初期表示処理 ***************************************/
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() _officeMst: MstChild[] = [];
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() _busyoMst: MstChild[] = [];
	@Input() busyoMst: Mst[] = [];
	/** 分類コンボボックスデータ */
	@Input() clsMst: Mst[] = [];
	/** 機種コンボボックスデータ */
	@Input() _modelMst: MstChild[] = [];
	@Input() modelMst: Mst[] = [];
	@Input() lcMst: Mst[] = [];
	@Input() years: Mst[] = [];

	/**デフォルト画面幅 */
	ratio = [[20, 60, 20], [0, 100, 0], [0, 80, 20], [20, 80, 0]];
	frameId: number;
	frameWidth: number[];
	canShowSearchGrid: boolean = false;
	
	private element: HTMLElement;

	@ViewChild("exportData") exportDataTag: ElementRef;
	@ViewChild("search") searchCondPane: checkSkillLvSearchComponent;

	constructor(
		private translateService: TranslateService,
		private dialogService: DialogService,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private elementRef: ElementRef,
		private messageService: MessageService,
		private userService: UserService,
		private router: Router,
		private excelClientService : ExcelClientService,
		private checkSkillLvService: checkSkillLvService
	) {}
	
	ngOnInit(): void {
		if (!this.userService.isAuth("authCheckSkillLevel")) {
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
		this.frameId = 3;
		this.frameWidth = this.ratio[this.frameId];
		this.element = this.elementRef.nativeElement;
	}

	ngAfterViewInit() {
		this.loadingService.showLoading();
		this.checkSkillLvService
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
					this.clsMst = x.classList;
					this._modelMst = x.modelList;
					this.lcMst = x.lcList;
					this.years = x.years;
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
	changeLinkedCond(cond : checkSkillLvSearchCondition){
		this.loadingService.showLoading();

		let tmp_busyoMst = this._busyoMst;
		if(!!cond.department) {
			this.officeMst = this._officeMst.filter(r  =>
									r.parent == cond.department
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
			if(officeIDs.indexOf(cond.office) == -1){
				cond.office = "";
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
		//todo
		if(!!cond.lcCode) {
			this.modelMst = this._modelMst.filter(r  =>
				r.parent == cond.lcCode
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
		// todo
		if(!!cond.office) {
			tmp_busyoMst = tmp_busyoMst.filter(r  =>
								r.parent == cond.office
							);
		}
		
		//対象拠点部署がなければ無選択状態にリセット
		if(tmp_busyoMst.map(r => r.id).indexOf(cond.busyo) == -1){
			cond.busyo = "";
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

/*************************** 中央フレーム表示処理 ***************************************/

	/* 検索結果データ */
	gridData: checkSkillLvGridData[] = [];
	searchCondition;
	isSearch = false;
	/* 検索 */
	searchSkillLv(cond : checkSkillLvSearchCondition){
		this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		this.searchCondition = cond;
		this.checkSkillLvService
			.getSkillLvData(cond).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x;
					this.isSearch = (x != null || x.length > 0)
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					
					console.log(error.name)
					if (!!error.name && error.name == "TimeoutError") {
						this.messageService
							.open(
								this.translateService.instant("error.error"),
								this.translateService.instant("message.E005"),
								0,
								4
							).pipe(
							take(1))
							.subscribe(x => {
								console.error(error);
							});
					}else{
						this.errorService.showBackEndError(error);
					}
				}
			);
	}

    /** ファイルダウンロード */
    onExportAll() {
		// this.excelClientService.exportSubject.next();
		this.loadingService.showLoading();
		if(!this.searchCondition || !this.searchCondition.year  || this.searchCondition.year == ""){
			this.messageService
			.open(
				this.translateService.instant("error.error"),
				this.translateService.instant('message.K011'),
				0,
				4
			).pipe(
			take(1))
			.subscribe((x) => {
				
			});
			this.loadingService.hideLoading();
			return;
		}
		
		this.checkSkillLvService
			.downloadFile(this.searchCondPane.searchCondition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
                    const filename = this.getFileName(x.headers);
                    const filedata : Blob = x.body;
					if (window.navigator.msSaveBlob) {
						window.navigator.msSaveBlob(filedata, filename);
					} else {
						let url = window.URL.createObjectURL(filedata);
						const link: HTMLAnchorElement = this.element.querySelector(
							"#fileDonwload"
						) as HTMLAnchorElement;
						link.href = url;
						link.download = filename;
						link.click();
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

    /** httpレスポンスヘッダからダウンロードファイル名を取り出す */
    private getFileName(headers : HttpHeaders ): string{
        const key : string = "filename*=UTF-8''";
        const cd :string = headers.get('content-disposition');
        //ファイル名より前の不要な文字列を削除
        const start = cd.indexOf(key)
        var filename = cd.slice(start + key.length)
        //ファイル名末尾を確定させる
        const end = filename.indexOf(";");
        filename = (end > -1)
                    ? filename.substring(0, end)
                    : filename
                ;
        return decodeURIComponent(filename);
    }

}
