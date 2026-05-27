
import {finalize, take} from 'rxjs/operators';
import {
	Component,
	OnInit,
	AfterViewInit,
	ViewChild,
	ElementRef,
} from "@angular/core";
import { UserService } from "@app/services/user.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { SkillInputService } from "@app/services/skill-input.service";
import { ErrorService } from "@app/services/error.service";
import { SkillInputSummary } from "@app/data/skill-input/skill-input-summary.model";
import { SkillInputStatus } from "@app/data/skill-input/skill-input-status.model";
import { Mst } from "@app/data/mst";
import { TranslateService } from "@ngx-translate/core";
import { SkillInputRowdataResponse } from "@app/data/skill-input/skill-input-rowdata-response.model";
import { SkillInputRow } from "@app/data/skill-input/skill-input-rowdata.model";
import { MessageService, DialogService } from "@cfw/service";
import { saveDownloadFile } from "@cfw/datas";
import { SkillInputGridComponent } from "@app/components/contents/skill-input/skill-input-grid/skill-input-grid.component";
import { ActivatedRoute } from "@angular/router";
import { SearchEvaledDialog } from "@app/components/dialogs/SearchEvaled/searchEvaled-dialog.component";
import { SkillInputSelectorRawResponse } from "@app/data/skill-input/skill-input-selector-raw-response";
import { SkillInputSelectorComponent } from "@app/components/contents/skill-input/skill-input-selector/skill-input-selector.component";
import { ManualManageDialogComponent } from "@app/components/dialogs/manual-manage/manual-manage.component";
import { SkillInputTemplate } from "@app/components/exportExcelJS/excelTemplate/skill-input-template";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import { async } from "@angular/core/testing";
import * as Excel from "exceljs";
import { version } from "process";
import { parseInt } from "lodash";
import * as moment from 'moment';


@Component({
	selector: "app-skill-input",
	templateUrl: "./skill-input.component.html",
	styleUrls: ["./skill-input.component.css"],
})
export class SkillInputComponent implements OnInit, AfterViewInit {
	@ViewChild("selectgrid") selectgrid: SkillInputSelectorComponent;
	@ViewChild("grid") grid: SkillInputGridComponent;
	@ViewChild("fileInput") fileInput: ElementRef;
	@ViewChild("fileOutput") fileOutput: ElementRef;

	/** 各機能の権限 */
	funcAuth = {
		/** 画面表示制御 */
		isShow: false,
		/** 他者の表示可否 */
		others: false,
		/** 協力会社であるか */
		isPartner: false,
		/** Excel I/O権限 */
		canExport: false,
		canImport: false,
	};
	/**デフォルト画面幅 */
	ratio = [[32, 53, 15]];
	frameId: number;
	frameWidth: number[];
	private element: HTMLElement;

	/** 画面モード(t:評価者 f:批評家者) */
	dspEvalMode: boolean = true;
	/** 画面表示状態 */
	displayStatus = SkillInputComponent.Status.Ready;
	enumDisplayStatus = SkillInputComponent.Status;
	userId: string = "";
	targetUserId: string = "";
	/** 表示中の年 */
	displayYear: string = undefined;
	/** 選択中の年 */
	selectedYear: string = undefined;
	/** 過去参照プルダウン */
	yearPulldown: Mst[] = [];
	/** 選択中の評価者 */
	selectedEvalUser: string = undefined;
	/** 評価者プルダウン */
	evalUserPulldown: Mst[] = [];
	/** 期データ */
	status: SkillInputStatus = undefined;
	/** ヘッダーデータ */
	summary: SkillInputSummary = undefined;
	/** 社員種別(1:社員 2:協力会社社員) */
	empType: number = 1;
	/** 左ペインのGridData */
	selectorData: SkillInputSelectorRawResponse[] = [];
	/** 現在選択中の左ペイン項目データ */
	nowShowSelectData: SkillInputSelectorRawResponse = undefined;
	/** GridData */
	gridData: SkillInputRow[] = [];
	/** Levelの詳細情報 */
	strLevelIgr: string = "";
	/** 過去参照か */
	isPast: boolean = false;
	skillRequired: any;
	constructor(
		private userService: UserService,
		private loadingService: LoadingManageService,
		private skillInputService: SkillInputService,
		private errorService: ErrorService,
		private translateService: TranslateService,
		private messageService: MessageService,
		private route: ActivatedRoute,
		private dialogService: DialogService,
		private elementRef: ElementRef,
		private excelClientService : ExcelClientService
	) {
		const { snapshot } = this.route;
		// snapshotを参照する
		if (!snapshot.data.isEval) {
			// 画面を被評価者モードで開いた場合の処理
			this.dspEvalMode = false;
		}
		this.frameId = 0;
		this.frameWidth = this.ratio[this.frameId];
		this.element = this.elementRef.nativeElement;
	}

	ngOnInit() {
		//URLパラメータより対象社員のUserIdを取得(メール遷移用)
		const tgtUsrId: string = this.route.snapshot.queryParamMap.get("syain");
		//自分のUserIdを設定
		this.userId = this.userService.userId;
		//表示対象のUserIdを設定
		this.targetUserId =
			!!tgtUsrId && tgtUsrId != "" && !!this.dspEvalMode
				? tgtUsrId
				: this.userId;
		this.setFuncAuth();
		//ユーザー権限が他者データの権限を持たない場合、強制的に画面モードを被評価者モードに変更
		if (!this.funcAuth.others) {
			this.dspEvalMode = false;
			//他人の情報を表示しないために、表示対象のUserIdを自分のUserIdに設定
			this.targetUserId = this.userId;
		}
		//権限による自分の社員種別を設定。権限が協力会社社員であれば協力会社を設定。
		this.empType = this.funcAuth.isPartner ? 2 : 1;
	}
	/**
	 * 権限によって使用可能な機能を設定
	 */
	private setFuncAuth() {
		this.funcAuth = {
			isShow: this.userService.isAuth("authTopPage"),
			others: this.userService.isAuth("authEditSkillOthers"),
			isPartner:
				this.userService.isAuth("authEditSkillMyself") &&
				!this.userService.isAuth("authEditSkillOthers") &&
				!this.userService.isAuth("authEditSkillExport") &&
				!this.userService.isAuth("authEditSkillImport"),
			canExport: this.userService.isAuth("authEditSkillExport"),
			canImport: this.userService.isAuth("authEditSkillImport"),
		};
	}

	ngAfterViewInit() {
		this.getSkillData();
	}

	/** 画面基礎データ取得 */
	private getSkillData() {
		//画面を待機に指定
		this.displayStatus = SkillInputComponent.Status.Ready;
		this.loadingService.showLoading();
		this.skillInputService
			.getTargetData(
				this.targetUserId,
				this.dspEvalMode ? this.empType : 1
			).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.nowShowSelectData = undefined;
					this.selectorData = [];
					this.gridData = [];
					try {
						if (!!x.evalList) {
							this.evalUserPulldown = x.evalList;
						}
						this.summary = x.userInfo;
						this.empType = this.summary.employeeKind;
						this.strLevelIgr = "";
						this.selectedEvalUser = undefined;
						if (!!x.yearList.length) {
							//年度プルダウンデータを「XXXX年3月期」形式に変更
							this.yearPulldown = x.yearList.map((yl) => {
								return {
									id: yl,
									name: this.translateService.instant(
										"template.fiscalYearEnded",
										{ value: yl }
									),
								} as Mst;
							});
							if (!!this.yearPulldown.length) {
								//年度プルダウンの指定値に最新年度を指定
								this.displayYear = this.yearPulldown[0].id;
								this.selectedYear = this.displayYear;
								this.isPast = false;
							}
							if (!!x.modelList) {
								this.selectorData = x.modelList.map(
									(v, idx) => {
										return {
											id: idx,
											clscd: v.clscd,
											clsnm: v.clsnm,
											evalsyain: v.evalsyain,
											lccd: v.lccd,
											lcnm: v.lcnm,
											mdlcd: v.mdlcd,
											mdlnm: v.mdlnm,
											status: v.status,
										} as SkillInputSelectorRawResponse;
									}
								);
								this.displayStatus =
									SkillInputComponent.Status.Ok;
							}
						} else {
							//年度取得失敗
							this.displayStatus =
								SkillInputComponent.Status.YearNotFound;
						}
					} catch (error) {
						console.error(error);
						this.displayStatus =
							SkillInputComponent.Status.SkillSheetNotFound;
					}
				},
				(error) => {
					//その他エラー
					console.error(error);
					this.loadingService.hideLoading();
					if (
						error.error.exception ==
						"jp.co.muratec.exception.SkillEditDataNotFoundException"
					) {
						console.error("skill-input data is not found.");
					} else {
						//想定済エラーパターンなのでダイアログを出さない
						this.errorService.showBackEndError(error);
					}
					this.displayStatus =
						SkillInputComponent.Status.SkillSheetNotFound;
				}
			);
	}
	/** 画面基礎データ取得(項目更新後) */
	private getSkillDataAfterUpsert(dt: SkillInputSelectorRawResponse) {
		this.loadingService.showLoading();
		this.skillInputService
			.getTargetData(
				this.targetUserId,
				this.dspEvalMode ? this.empType : 1
			).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					try {
						if (!!x.evalList) {
							this.evalUserPulldown = x.evalList;
						}
						this.summary = x.userInfo;
						this.empType = this.summary.employeeKind;
						this.strLevelIgr = "";
						this.selectedEvalUser = undefined;
						if (!!x.yearList.length) {
							//年度プルダウンデータを「XXXX年3月期」形式に変更
							this.yearPulldown = x.yearList.map((yl) => {
								return {
									id: yl,
									name: this.translateService.instant(
										"template.fiscalYearEnded",
										{ value: yl }
									),
								} as Mst;
							});
							if (!!this.yearPulldown.length) {
								//年度プルダウンの指定値に最新年度を指定
								this.displayYear = this.yearPulldown[0].id;
								this.selectedYear = this.displayYear;
								this.isPast = false;
							}
							if (!!x.modelList) {
								x.modelList.forEach((element) => {
									const slDtIdx = this.selectorData.findIndex(
										(v) => {
											return (
												v.clscd == element.clscd &&
												v.lccd == element.lccd &&
												v.mdlcd == element.mdlcd
											);
										}
									);
									if (slDtIdx != -1) {
										this.selectorData[slDtIdx].status =
											element.status;
									}
									if (!!this.selectgrid) {
										this.selectgrid.updateRowValue();
										this.selectgrid.clickGridEmulation(dt);
									}
								});

								this.displayStatus =
									SkillInputComponent.Status.Ok;
							}
						} else {
							//年度取得失敗
							this.displayStatus =
								SkillInputComponent.Status.YearNotFound;
						}
					} catch (error) {
						console.error(error);
						this.displayStatus =
							SkillInputComponent.Status.SkillSheetNotFound;
					}
				},
				(error) => {
					//その他エラー
					console.error(error);
					this.loadingService.hideLoading();
					if (
						error.error.exception ==
						"jp.co.muratec.exception.SkillEditDataNotFoundException"
					) {
						console.error("skill-input data is not found.");
					} else {
						//想定済エラーパターンなのでダイアログを出さない
						this.errorService.showBackEndError(error);
					}
					this.displayStatus =
						SkillInputComponent.Status.SkillSheetNotFound;
				}
			);
	}

	/** 変更はあるか？ */
	isChangedGridData(): boolean {
		if (!!this.gridData) {
			return this.gridData.some((v) => {
				return (
					v.init != v.initBase ||
					v.target != v.targetBase ||
					v.result != v.resultBase ||
					v.training != v.trainingBase ||
					v.vrTraining != v.vrTrainingBase
				);
			});
		} else {
			return false;
		}
	}

	/** 被評価者検索は表示・押下可能か？ */
	canClickCallSearchEvaled(): boolean {
		return this.funcAuth.others;
	}
	/** 被評価者検索 */
	onCallSearchEvaled() {
		if (this.isChangedGridData()) {
			this.messageService
				.open(
					this.translateService.instant("skillInput.skillInput"),
					this.translateService.instant("message.Q002"),
					1,
					2
				).pipe(
				take(1))
				.subscribe((x) => {
					if (x == 0) {
						this.showSearchEvaledDialog();
					}
				});
		} else {
			this.showSearchEvaledDialog();
		}
	}

	/**
	 * 	被評価者検索ダイアログを呼び出す
	 * 　@param res　社員番号＆社員種別
	 */
	showSearchEvaledDialog() {
		const dialogRef = this.dialogService.Instantiate(SearchEvaledDialog);
		const WLSubRegDialog = dialogRef.instance as SearchEvaledDialog;
		const dialog = WLSubRegDialog.open();
		//設定項目ここまで
		WLSubRegDialog.returnData.pipe(take(1)).subscribe((res) => {
			//表示するユーザーを選んだ人に指定
			this.targetUserId = res.userId;
			//選んだ人の社員種別を設定
			this.empType = res.empType;
			//画面モードを評価者モードに変更
			this.dspEvalMode = true;
			//Grid部分の画面をリロードし、設定した情報で表示を行う
			this.getSkillData();
		});
	}

	/** 左ペインGridのselectイベント */
	onSelectModelRow(ev: SkillInputSelectorRawResponse) {
		this.loadingService.showLoading();
		this.skillInputService
			.getMainGridData(this.targetUserId, this.displayYear, ev).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					// let countRequired;
					// for(let i = 0; i < x.skillEditData.length ; i++){
					// 	if(x.skillEditData[i].dyset == x.skillEditData[i].dyupd){
					// 		countRequired = x.skillEditData.filter(v => {return v.requiredFlg == 1}).length
					// 	}
					// 	else{
					// 		countRequired = x.skillEditData.filter(v => {return v.requiredFlg == 1 && v.rst != 1 && v.rst != 2}).length
					// 	}
					// }
					this.nowShowSelectData = ev;
					if (!!x.skillEditData && !!x.levelInfo) {
						this.strLevelIgr =
							this.translateService.instant(
								"skillInput.gridGroup.initLevel",
								{
									level: x.levelInfo.beginLv
										? x.levelInfo.beginLv.toString()
										: "-",
								}
							) +
							"　　" +
							this.translateService.instant(
								"skillInput.gridGroup.nowLevel",
								{
									level: x.levelInfo.nowLv
										? x.levelInfo.nowLv.toString()
										: "-",
								}
							) +
                            "　　" +
                            //(requireCnt==0)＝表示する必要なし
                            (
                                (x.levelInfo.requireCnt > 0)
                                    ? this.translateService.instant(
                                        "skillInput.gridGroup.nextLevel",
                                        {
                                            nextCount: x.levelInfo.requireCnt
                                                ? x.levelInfo.requireCnt.toString()
                                                : "0",
                                            workName: x.levelInfo.requireWrk
                                                ? x.levelInfo.requireWrk
                                                : "-",
                                        }
                                    )
                                    : ""
							) + 
							"　　" + 								
								this.translateService.instant(
									"skillInput.gridGroup.skillRequired",	
										{
											skillRequired: x.skillEditData.filter(v => {return v.requiredFlg == 1 && v.rst != 2 && v.init != 1}).length
										
										}						
									)								

						this.gridData = (x.skillEditData as SkillInputRowdataResponse[]).map(
							(v) => {
								return {
									id: v.sklCd.toString(),
									skillCode: v.sklCd,
									modelCode: Number(ev.mdlcd),
									levelBefore: x.levelInfo.beginLv
										? x.levelInfo.beginLv
										: 0,
									levelNow: x.levelInfo.nowLv
										? x.levelInfo.nowLv
										: 0,
									requireCount: x.levelInfo.requireCnt
										? x.levelInfo.requireCnt
										: 0,
									requireWorkName: x.levelInfo.requireWrk
										? x.levelInfo.requireWrk
										: "",
									lcName: ev.lcnm,
									className: ev.clsnm,
									modelName: ev.mdlnm,
									workName: v.wrkNm,
									ptName: v.ptNm,
									skillName: v.sklNm,
									skillDetail: v.sklDtl,
									init: v.init == 1,
									target: v.tgt == 1,
									result: v.rst != 0,
									initBase: v.init == 1,
									targetBase: v.tgt == 1,
									resultBase: v.rst != 0,
									initActive: v.init != 2,
									targetActive: v.init != 2,
									resultActive: v.rst != 2,
									manual: v.mnlCnt,
									training: v.trng != 0,
									trainingBase: v.trng != 0,
									trainingActive: v.trng !=2,
									vrTraining: v.vrTrng != 0,
									vrTrainingBase: v.vrTrng != 0,
									vrTrainingActive: v.vrTrng !=2,
									requiredFlg: v.requiredFlg,
								} as SkillInputRow;
							}
						);
					} else {
						this.gridData = [];
					}
					this.status = x.status;
					if (!!this.status.evalSyain) {
						this.selectedEvalUser = this.status.evalSyain;
					} else {
						this.selectedEvalUser = undefined;
					}
					if (this.grid) {
						this.grid.reloadColumns(this.isPast, this.status);
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	/** 過去参照ボタン押下 */
	onViewPast() {
		if (this.isChangedGridData()) {
			this.messageService
				.open(
					this.translateService.instant("skillInput.skillInput"),
					this.translateService.instant("message.Q002"),
					1,
					2
				).pipe(
				take(1))
				.subscribe((x) => {
					if (x == 0) {
						this.viewPast();
					}
				});
		} else {
			this.viewPast();
		}
	}

	/** 過去参照 */
	viewPast() {
		this.loadingService.showLoading();
		this.skillInputService
			.getPastData(this.targetUserId, this.selectedYear).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.displayYear = this.selectedYear;
					if (this.yearPulldown.length) {
						//表示する年度が最新でなければ過去参照とする
						this.isPast =
							this.displayYear != this.yearPulldown[0].id;
					}
					this.nowShowSelectData = undefined;
					this.status = undefined;
					this.selectorData = [];
					this.gridData = [];
					try {
						this.strLevelIgr = "";
						if (!!x.modelList) {
							this.selectorData = x.modelList.map((v, idx) => {
								return {
									id: idx,
									clscd: v.clscd,
									clsnm: v.clsnm,
									evalsyain: v.evalsyain,
									lccd: v.lccd,
									lcnm: v.lcnm,
									mdlcd: v.mdlcd,
									mdlnm: v.mdlnm,
									status: v.status,
								} as SkillInputSelectorRawResponse;
							});
						}
						if (!!this.selectgrid) {
							this.selectgrid.ngOnInit();
						}
					} catch (error) {
						console.error(error);
						this.displayStatus =
							SkillInputComponent.Status.SkillSheetNotFound;
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}
	/** Excel出力ボタンは押下可能か */
	canPushExportExcel(): boolean {
		if (!!this.status && this.funcAuth.canExport) {
			return true;
		} else {
			return false;
		}
	}
	/** Excel出力ボタン押下 */
	onExportExcel() {
		if (this.canPushExportExcel() && !!this.funcAuth.canExport) {
			if (this.isChangedGridData()) {
				this.messageService
					.open(
						this.translateService.instant("skillInput.skillInput"),
						this.translateService.instant("message.Q002"),
						1,
						2
					).pipe(
					take(1))
					.subscribe((x) => {
						if (x == 0) {
							this.exportExcel();
						}
					});
			} else {
				this.exportExcel();
			}
		}
	}

	/** Excel出力処理 */
	async exportExcel() {
		if (this.canPushExportExcel && !!this.funcAuth.canExport) {
			this.skillInputService
				.exportExcel(
					this.targetUserId,
					this.displayYear,
					this.nowShowSelectData
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
				}),)
				.subscribe(
					(x) => {
						this.processExportExcel(x);
					},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	processExportExcel(dataExport){
		let fileName = this.targetUserId + "_個人スキル入力データ.xlsx"
		const workbook = this.excelClientService.createWorkBook();
		const worksheet = this.excelClientService.createSheetgridLines(workbook,fileName);

		this.excelClientService.createTemplate(worksheet, SkillInputTemplate);
		this.setColWidth(worksheet)
		
		const cellB1 = worksheet.getCell('B1')
		cellB1.value = this.targetUserId.toString();
		this.setStyleCell(cellB1)

		const cellD1 =  worksheet.getCell('D1')
		cellD1.value = dataExport.userInfo.usrnm;
		this.setStyleCell(cellD1)

		const cellF1 =  worksheet.getCell('F1')
		cellF1.value = dataExport.userInfo.dpmnm;
		this.setStyleCell(cellF1)

		const cellB2 =  worksheet.getCell('B2')
		cellB2.value = dataExport.userInfo.officenm;
		this.setStyleCell(cellB2)

		const cellD2 =  worksheet.getCell('D2')
		cellD2.value = dataExport.userInfo.busyonm;
		this.setStyleCell(cellD2)

		const cellF2 =  worksheet.getCell('F2')
		cellF2.value = dataExport.userInfo.busyonm2;
		this.setStyleCell(cellF2)

		const cellB3 =  worksheet.getCell('B3')
		cellB3.value = new Date().toLocaleDateString('en-ZA');
		this.setStyleCell(cellB3)

		const cellO1 =  worksheet.getCell('O1')
		cellO1.value = this.translateService.getDefaultLang().toUpperCase()
		
		let startRow = 8
		for(let i = 0; i < dataExport.data.skillEditData.length ; i++){
			let startColumn = 1;
				while(startColumn < 18){
					// column A
					const row = worksheet.getRow(startRow);
					row.getCell(startColumn).value = dataExport.modelInfo.lcnm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column B
					row.getCell(startColumn).value = dataExport.modelInfo.clsnm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					// column C
					row.getCell(startColumn).value = dataExport.modelInfo.mdlnm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column D
					row.getCell(startColumn).value = dataExport.data.levelInfo.beginLv.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column E
					row.getCell(startColumn).value = dataExport.data.levelInfo.nowLv.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column F
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].wrkNm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column G
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].ptNm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column H
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].sklNm;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column I
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].sklDtl;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column J
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].requiredFlg.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column K
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].init.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column L
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].tgt.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column M
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].rst.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column N
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].trng.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column O
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].vrTrng.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column P
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].mnlCnt;	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;

					//column Q
					row.getCell(startColumn).value = dataExport.data.skillEditData[i].sklCd.toString();	
					this.setStyleCell(row.getCell(startColumn))
					startColumn++;
				}
			startRow++;
		}

		this.excelClientService.saveWorkbook(workbook,fileName);
	}

	writeDataToSheet(worksheet){
		worksheet.getCell('B1').value = this.targetUserId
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
		worksheet.getColumn(1).width = 15;
		worksheet.getColumn(2).width = 15;
		worksheet.getColumn(3).width = 15;
		worksheet.getColumn(4).width = 15;
		worksheet.getColumn(5).width = 15;
		worksheet.getColumn(6).width = 25;
		worksheet.getColumn(7).width = 15;
		worksheet.getColumn(8).width = 15;
		worksheet.getColumn(9).width = 20;
		worksheet.getColumn(10).width = 15;
		worksheet.getColumn(11).width = 15;
		worksheet.getColumn(12).width = 15;
		worksheet.getColumn(13).width = 15;
		worksheet.getColumn(14).width = 15;
		worksheet.getColumn(15).width = 15;
		worksheet.getColumn(16).width = 15;
		worksheet.getColumn(17).width = 15;
	}

	/*
	async exportExcelData(x: string) {
		const bld = await this.b64ToBlob(x);
		if (window.navigator.msSaveBlob) {
			window.navigator.msSaveBlob(
				bld,
				this.targetUserId + "_個人スキル入力データ" + ".xlsx"
			);
		} else {
			let url = window.URL.createObjectURL(bld);
			const link: HTMLAnchorElement = this.element.querySelector(
				"#file-donwload"
			) as HTMLAnchorElement;
			link.href = url;
			link.download =
				this.targetUserId + "_個人スキル入力データ" + ".xlsx";
			link.click();
		}
	}
	*/

	/** Base64をBlobに変換するやつ */
	/*
	private b64ToBlob(b64: string) {
		return fetch(
			`data:${"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"};base64,` +
				b64
		).then((response) => response.blob());
	}
	*/

	/** Excelアップロードボタンは押下可能か */
	canPushImportExcel(): boolean {
		if (
			!!this.status &&
			this.funcAuth.canImport &&
			!this.isPast &&
			!!this.nowShowSelectData
		) {
			if (this.dspEvalMode) {
				return true;
			} else {
				//return this.status.stsCd == 1 || this.status.stsCd == 3;
				return true;
			}
		} else {
			return false;
		}
	}
	/** Excelアップロードボタン押下 */
	onImportExcel() {
		if (this.canPushImportExcel()) {
			if (this.isChangedGridData()) {
				this.messageService
					.open(
						this.translateService.instant("skillInput.skillInput"),
						this.translateService.instant("message.Q002"),
						1,
						2
					).pipe(
					take(1))
					.subscribe((x) => {
						if (x == 0) {
							if (!!this.fileInput) {
								this.fileInput.nativeElement.value = "";
								this.fileInput.nativeElement.click();
							}
						}
					});
			} else {
				if (!!this.fileInput) {
					this.fileInput.nativeElement.value = "";
					this.fileInput.nativeElement.click();
				}
			}
		}
	}

	/** ファイルChangeイベント */
	 async importExcel(file) {
		if (this.canPushImportExcel()) {
			if (!!file.length && this.canPushImportExcel()) {
				const workbook = new Excel.Workbook();
				const target: DataTransfer = <DataTransfer>(file[0]);
				if (file.length !== 1) {
				  throw new Error('Cannot use multiple files');
				}
				let dataImport = [];
				const arryBuffer = new Response(file[0]).arrayBuffer();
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
						//validate template
						// validate LC Header Name
						const row6 = worksheet.getRow(6);
						const getLcHeaderName = this.getCellValue(1, row6, false)
						// validate UserId
						const row1 =  worksheet.getRow(1);
						const getUserId = this.getCellValue(2, row1, false)
						// validate version 
						const getVersion = this.getCellValue(15, row1, false)
						if(this.translateService.getDefaultLang() != null && this.translateService.getDefaultLang().toUpperCase() != getVersion){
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
						else if(!getLcHeaderName || (!getUserId || (getUserId != null && getUserId != this.targetUserId))){
							this.messageService
										.open(
											this.translateService.instant(
												"error.error"
											),
											this.translateService.instant(
												"error.systemError"
											),
											0,
											4
										)
						}
						else{
							for(let i = 8; i <= worksheet.rowCount; i++){
								const row = worksheet.getRow(i);
								const getLcName = row.getCell(1).value
								if(!getLcName){
									break;
								}
								dataImport.push({
									init : this.getCellValue(11, row, false),
									tgt : this.getCellValue(12, row, false),
									rst : this.getCellValue(13, row, false),
									trng : this.getCellValue(14, row, false),
									vrTrng : this.getCellValue(15, row, false),
									sklCd : this.getCellValue(17, row, false)
								})
							}								
							this.updateCheck(dataImport);
						}
					});
				});
				// this.loadingService.showLoading();
				// let inputFileFormData = new FormData();
				// inputFileFormData.append("targetUserId", this.targetUserId);
				// inputFileFormData.append("userId", this.userService.userId);
				// inputFileFormData.append("FileData", file[0]);
				// inputFileFormData.append("year", this.displayYear);
				// inputFileFormData.append(
				// 	"lang",
				// 	this.translateService.getDefaultLang()
				// );
				// this.skillInputService
				// 	.uploadExcel(inputFileFormData)
				// 	.take(1)
				// 	.finally(() => {
				// 		this.loadingService.hideLoading();
				// 	})
				// 	.subscribe(
				// 		(x) => {
				// 			//ここにファイルアップロードボタン押下後の処理を入力
				// 			this.updateCheck(x);
				// 		},
				// 		(error) => {
				// 			let isVerErr = false;
				// 			console.error(error);
				// 			this.loadingService.hideLoading();
				// 			if (!!error.error) {
				// 				if (error.error.message == "invalid version.") {
				// 					isVerErr = true;
				// 					this.messageService
				// 						.open(
				// 							this.translateService.instant(
				// 								"error.error"
				// 							),
				// 							this.translateService.instant(
				// 								"message.K007"
				// 							),
				// 							0,
				// 							4
				// 						)
				// 						.take(1)
				// 						.subscribe((x) => {
				// 							console.error(error);
				// 						});
				// 				}
				// 			}
				// 			if (!isVerErr) {
							//this.errorService.showBackEndError(error);
				// 			}
				// 		}
				// 	);
			}
		}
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

	/** Excel入力をソースとしてチェックボックスを上書き */
	updateCheck(x: any[]) {
		this.loadingService.showLoading();
		this.gridData.forEach((v) => {
			const ipdt = x.find((v2) => {
				return v.skillCode.toString() == v2.sklCd;
			});

			if (
				v.initActive &&
				(this.dspEvalMode
					? this.status.stsCd == 1 || this.status.stsCd == 2
					: this.status.stsCd == 1)
			) {
				if (!!ipdt) {
					v.init = ipdt.init == "1";
				} else {
					v.init = v.initBase;
				}
			}
			if (
				v.targetActive &&
				(this.dspEvalMode
					? this.status.stsCd == 1 || this.status.stsCd == 2
					: this.status.stsCd == 1)
			) {
				if (!!ipdt) {
					v.target = ipdt.tgt == "1";
				} else {
					v.target = v.targetBase;
				}
			}
			if (
				v.resultActive &&
				(this.dspEvalMode
					? this.status.stsCd == 3 || this.status.stsCd == 4
					: this.status.stsCd == 3)
			) {
				if (!!ipdt) {
					v.result = ipdt.rst == "1";
				} else {
					v.result = v.resultBase;
				}
			}
			if (v.trainingActive) {
				if (!!ipdt) {
					v.training = ipdt.trng == "1";
				} else {
					v.training = v.trainingBase;
				}
			}
			if (v.vrTrainingActive) {
				if (!!ipdt) {
					v.vrTraining = ipdt.vrTrng == "1";
				} else {
					v.vrTraining = v.vrTrainingBase;
				}
			}
			// if(!!ipdt){
			// 	if(ipdt.skillRequired == "1"){
			// 		v.requiredFlg = 1;
			// 	}				
			// }
		});
		if (!!this.grid) {
			this.grid.updateData();
		}
		this.loadingService.hideLoading();
	}

	/** 保存ボタンは押下可能か */
	canPushSave(): boolean {
		if (!!this.status && !this.isPast) {
			if (this.dspEvalMode) {
				return !!this.nowShowSelectData;
			} else {
				return (
					/**(this.status.stsCd == 1 || this.status.stsCd == 3) &&**/
					!!this.nowShowSelectData
				);
			}
		} else {
			return false;
		}
	}
	/** 保存ボタン押下 */
	onSave() {
		if (this.canPushSave()) {
			this.loadingService.showLoading();
			this.skillInputService
				.saveTargetData(
					this.targetUserId,
					0,
					this.gridData,
					this.displayYear,
					this.dspEvalMode,
					this.nowShowSelectData
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
					this.onSelectModelRow(this.nowShowSelectData);
				}),)
				.subscribe(
					(x) => {},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	/** 返却ボタンは押下可能か */
	canPushRetract(): boolean {
		if (!this.isPast) {
			return true;
		} else {
			return false;
		}
	}

	/** 返却ボタン押下 */
	onRetract(dt: [SkillInputSelectorRawResponse, boolean]) {
		if (this.canPushRetract()) {
			this.loadingService.showLoading();
			this.skillInputService
				.saveTargetData(
					this.targetUserId,
					3,
					dt[1] ? this.gridData : [],
					this.displayYear,
					this.dspEvalMode,
					dt[0]
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
				}),)
				.subscribe(
					(x) => {
						this.getSkillDataAfterUpsert(dt[0]);
					},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	/** 承認ボタンは押下可能か */
	canPushApprove(): boolean {
		if (!this.isPast) {
			return true;
		} else {
			return false;
		}
	}

	/** 承認ボタン押下 */
	onApprove(dt: [SkillInputSelectorRawResponse, boolean]) {
		if (this.canPushApprove()) {
			this.loadingService.showLoading();
			this.skillInputService
				.saveTargetData(
					this.targetUserId,
					2,
					dt[1] ? this.gridData : [],
					this.displayYear,
					this.dspEvalMode,
					dt[0]
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
				}),)
				.subscribe(
					(x) => {
						this.getSkillDataAfterUpsert(dt[0]);
					},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	/** 評価者プルダウンは変更可能か */
	canChangeEvalUserPullDown(): boolean {
		if (!!this.dspEvalMode) {
			return this.canPushChangeEval();
		} else {
			return this.canPushApply();
		}
	}

	isSelectedEvalUser(dt: SkillInputSelectorRawResponse): boolean {
		return !!dt.evalsyain && dt.evalsyain != "";
	}

	/** 申請ボタンは押下可能か */
	canPushApply(): boolean {
		if (!this.isPast) {
			return true;
		} else {
			return false;
		}
	}
	/** 申請ボタン押下 */
	onApply(dt: [SkillInputSelectorRawResponse, boolean]) {
		if (this.canPushApply() && this.isSelectedEvalUser(dt[0])) {
			this.loadingService.showLoading();
			this.skillInputService
				.saveTargetData(
					this.targetUserId,
					1,
					dt[1] ? this.gridData : [],
					this.displayYear,
					this.dspEvalMode,
					dt[0],
					dt[0].evalsyain
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
				}),)
				.subscribe(
					(x) => {
						this.getSkillDataAfterUpsert(dt[0]);
					},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	/** 評価者変更ボタンは押下可能か */
	canPushChangeEval(): boolean {
		if (!this.isPast) {
			return true;
		} else {
			return false;
		}
	}

	/** 評価者変更ボタン押下 */
	onChangeEval(dt: [SkillInputSelectorRawResponse, boolean]) {
		if (this.canPushChangeEval() && this.isSelectedEvalUser(dt[0])) {
			this.loadingService.showLoading();
			this.skillInputService
				.saveTargetData(
					this.targetUserId,
					4,
					dt[1] ? this.gridData : [],
					this.displayYear,
					this.dspEvalMode,
					dt[0],
					dt[0].evalsyain
				).pipe(
				take(1),
				finalize(() => {
					this.loadingService.hideLoading();
				}),)
				.subscribe(
					(x) => {
						this.getSkillDataAfterUpsert(dt[0]);
					},
					(error) => {
						console.error(error);
						this.loadingService.hideLoading();
						this.errorService.showBackEndError(error);
					}
				);
		}
	}

	/** ThreePaneの幅変更Event */
	changeThreePaneWidth(width: number) {
		if (!!this.grid) {
			this.grid.sizeChange(width);
		}
	}

	/** マニュアルダイアログを開く */
	showManualFileDialog(ev: SkillInputRow) {
		const dialogRef = this.dialogService.Instantiate(
			ManualManageDialogComponent
		);
		const manualManageDialog = dialogRef.instance as ManualManageDialogComponent;
		manualManageDialog.setDialogParams(
			false,
			ev.skillCode,
			ev.skillName,
			this.translateService.getDefaultLang()
		);
		const dialog = manualManageDialog.open();
	}
}
export namespace SkillInputComponent {
	/** 過去参照 クエリパラメータ */
	export class PastViewParam {
		/** 年度 */
		year: number;
		/** ユーザID */
		userId: string;
	}

	export enum ViewMode {
		/** 現在 (当期) */
		Current,
		/** 過去参照 */
		Past,
	}

	export enum Status {
		Ready,
		Ok,
		YearNotFound = "skill not exists",
		SkillSheetNotFound = "skill not found",
	}
}
