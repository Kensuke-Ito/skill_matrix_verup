import { Component, OnInit, Input, ViewContainerRef, NgZone, ViewChild } from '@angular/core';
import { EventService, FrameSelectChangeEventData, FrameSizeChangeEventData, TabMoveEventData } from "@cfw/event";
import { TranslateService } from "@ngx-translate/core";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";
import { MessageService, DialogService } from "@cfw/service";
import { UserService } from "@app/services/user.service";
import { Router } from "@angular/router";

import { Mst } from "@app/data/mst";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス

import { checkTargetService } from "@app/services/check-target.service";
import { checkTargetSearchCondition } from "@app/data/check-target/check-target-search-condition";
import { checkTargetGridData } from "@app/data/check-target/check-target-grid-data.model";
import { stringify } from 'querystring';

import { checkTargetSearchComponent } from '@app/components/contents/check-target/check-target-search/check-target-search.component';

@Component({
	selector: 'check-target',
	templateUrl: './check-target.component.html',
	styleUrls: ["./check-target.component.css"]
})

export class checkTargetComponent {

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
	/** 完了・未完了選択コンボボックスデータ */
	@Input() isCompleted: Mst[] = [];

	@Input() lcList: Mst[] = [];
	/* 検索結果データ */
	gridData: checkTargetGridData[] = [];

	/**デフォルト画面幅 */
	ratio = [[20, 60, 20], [0, 100, 0], [0, 80, 20], [20, 80, 0]];
	frameId: number;
	frameWidth: number[];

	canShowSearchGrid: boolean = false;

	constructor(
		private translateService: TranslateService,
		private dialogService: DialogService,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private messageService: MessageService,
		private userService: UserService,
		private router: Router,

		private checkTargetService: checkTargetService
	) {}

	ngOnInit(): void {
		if (!this.userService.isAuth("authCheckTarget")) {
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

		this.frameId = 3;
		this.frameWidth = this.ratio[this.frameId];
	}


	ngAfterViewInit() {
		this.loadingService.showLoading();

		this.checkTargetService
			.getCondition()
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this._officeMst = x.officeList;
					this.officeMst = x.officeList;
					this._busyoMst = x.busyoList;
					this.busyoMst = x.busyoList;
					this.clsMst = x.classList;
					this._modelMst = x.modelList;
					this.lcList = x.lcList;
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);

		/** 今期の目標(完了・未完了)条件 */
		this.isCompleted = [
			{
				id: "-1",
				name: "",
			},
			{
				id: "1",
				name: this.translateService.instant(
					"checkTarget.condition.isCompleted.completed"
				),
			},
			{
				id: "0",
				name: this.translateService.instant(
					"checkTarget.condition.isCompleted.uncompleted"
				),
			},
		];
	}


	/** 
	 * 部門または事業所条件の変更イベント
	 * どちらかが変更された際にその下位要素の絞り込みを行う
	 * （「部門」→「事業所」→「拠点部署」の順 ）
	 */
	changeLinkedCond(cond : checkTargetSearchCondition){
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



	/** 検索 */
	searchTarget(cond : checkTargetSearchCondition){
		this.canShowSearchGrid = true;
		this.loadingService.showLoading();
		
		this.checkTargetService
			.getTargetData(cond)
			.take(1)
			.finally(() => {
				this.loadingService.hideLoading();
			})
			.subscribe(
				(x) => {
					let isAchievedMsg: string;
					this.gridData = x.map((record) => {
						if(record.targetAchieved == 0 ){
							isAchievedMsg = this.translateService.instant("checkTarget.griddata.uncompleted");
						}else if(record.targetAchieved == 1 ){
							isAchievedMsg = this.translateService.instant("checkTarget.griddata.completed");
						}else{
							isAchievedMsg ="error.";
						}
						let x :checkTargetGridData = {
							employeeNo: record.employeeNo,
							employeeName: record.employeeName,
							evaluatorName: record.evaluatorName,
							className: record.className,
							modelName: record.modelName,
							workName: record.workName,
							partsName: record.partsName,
							skillName: record.skillName,
							lcName: record.lcName,
							skillDetail: record.skillDetail,
							targetAchieved: record.targetAchieved,
							targetAchievedMsg: isAchievedMsg,
							departmentName: record.departmentName,
							officeName: record.officeName,
							busyoNameA: record.busyoNameA,
							busyoNameB: record.busyoNameB,
						}
						return x;
					});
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
							)
							.take(1)
							.subscribe(x => {
								console.error(error);
							});
					}else{
						this.errorService.showBackEndError(error);
					}
				}
				
			);


	}

}
