
import {finalize, take} from 'rxjs/operators';
import { Component, EventEmitter, OnInit, Output, ViewChild } from "@angular/core";
import { SelectDialogCore, CollaboGridComponent } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import { BaseManageService } from "@app/services/manage/base-manage.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";
import { MessageService } from "@cfw/service";
import { Mst } from "@app/data/mst";
import { ColDef } from "ag-grid";
import { BaseManageList } from "@app/data/manage/base-manage/base-manage-list";
import { MstChild } from "@app/data/check-target/mst-child";

import * as _ from "lodash";
import { Observable } from "rxjs";

@Component({
	selector: "app-base-manage",
	templateUrl: "./base-manage.component.html",
	styleUrls: ["./base-manage.component.css"],
})
export class BaseManageDialogComponent
	extends SelectDialogCore<any>
	implements OnInit {
	@ViewChild("resultGrid") fileGrid: CollaboGridComponent;

	
	private skillCode: number = -1;
	
	
	departmentMst: Mst[] = [];
	busyoMst: Mst[] = [];
	officeMst: Mst[] = [];
	private busyoMstBase: MstChild[] = [];
	private officeMstBase: MstChild[] = [];
	modeMst: Mst[] = [{ id: "-1", name: "" }];

	condition = {
		department: "",
		office: "",
		busyo: "",
		mode: "-1",
	};

	columnDefs: ColDef[] = [];

	gridData: BaseManageList[] = [];
	private gridDataBase: BaseManageList[] = [];

	constructor(
		private translateService: TranslateService,
		private loadingService: LoadingManageService,
		private baseManageService: BaseManageService,
		private errorService: ErrorService,
		private messageService: MessageService
	) {
		super();
	}

	ngOnInit() {
		this.condition = {
			department: "",
			office: "",
			busyo: "",
			mode: "-1",
		};

		this.modeMst = [
			{
				id: "-1",
				name: this.translateService.instant(
					"dialogs.baseManage.mode.all"
				),
			},
			{
				id: "1",
				name: this.translateService.instant(
					"dialogs.baseManage.mode.selectonly"
				),
			},
			{
				id: "0",
				name: this.translateService.instant(
					"dialogs.baseManage.mode.deselectonly"
				),
			},
		];

		this.setColDef();
	}

	ngAfterViewInit() {
		super.ngAfterViewInit();
		this.loadingService.showLoading();
		this.baseManageService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this.busyoMst = x.busyoList;
					this.officeMst = x.officeList;
					this.busyoMstBase = _.cloneDeep(x.busyoList);
					this.officeMstBase = _.cloneDeep(x.officeList);
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	setDialogParams(skillCode: number) {
		this.skillCode = skillCode;
	}

	/** カラム設定 */
	setColDef() {
		this.columnDefs = [
			{
				width: 80,
				headerCheckboxSelection: true,
				headerCheckboxSelectionFilteredOnly: true,
				checkboxSelection: true,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.baseManage.resultgrid.dspodr"
				),
				field: "odr",
				tooltipField: "odr",
				width: 100,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.baseManage.resultgrid.department"
				),
				field: "departmentName",
				tooltipField: "departmentName",
				width: 200,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.baseManage.resultgrid.office"
				),
				field: "officeName",
				tooltipField: "officeName",
				width: 200,
			},
			{
				headerName: this.translateService.instant(
					"dialogs.baseManage.resultgrid.busyo"
				),
				field: "busyoName",
				tooltipField: "busyoName",
				width: 200,
			},
		];
	}

	/**
	 * 部門または事業所条件の変更イベント
	 * どちらかが変更された際にその下位要素の絞り込みを行う
	 * （「部門」→「事業所」→「拠点部署」の順 ）
	 */
	changeLinkedCond() {
		this.loadingService.showLoading();

		let tmp_busyoMst = this.busyoMstBase;
		if (!!this.condition.department) {
			this.officeMst = this.officeMstBase
				.filter((r) => r.parent == this.condition.department)
				.map((r) => {
					let x = new Mst();
					x.id = r.id;
					x.name = r.name;
					return x;
				})
				.filter(
					(item, index, self) =>
						self.findIndex((_item) => _item.id === item.id) ===
						index
				);

			const officeIDs: string[] = this.officeMst.map((r) => r.id);
			//対象事業所がなければ無選択状態にリセット
			if (officeIDs.indexOf(this.condition.office) == -1) {
				this.condition.office = "";
			}
			//孫要素の絞り込み
			tmp_busyoMst = tmp_busyoMst.filter((r) => {
				return officeIDs.indexOf(r.parent) >= 0;
			});
		} else {
			this.officeMst = this.officeMstBase
				.map((r) => {
					let x = new Mst();
					x.id = r.id;
					x.name = r.name;
					return x;
				})
				.filter(
					(item, index, self) =>
						self.findIndex((_item) => _item.id === item.id) ===
						index
				);
		}

		if (!!this.condition.office) {
			tmp_busyoMst = tmp_busyoMst.filter(
				(r) => r.parent == this.condition.office
			);
		}

		//対象拠点部署がなければ無選択状態にリセット
		if (tmp_busyoMst.map((r) => r.id).indexOf(this.condition.busyo) == -1) {
			this.condition.busyo = "";
		}
		this.busyoMst = tmp_busyoMst
			.map((r) => {
				let x = new Mst();
				x.id = r.id;
				x.name = r.name;
				return x;
			})
			.filter(
				(item, index, self) =>
					self.findIndex((_item) => _item.id === item.id) === index
			);

		this.loadingService.hideLoading();
	}

	/** 検索ボタン押下 */
	onSearch() {
		this.loadingService.showLoading();
		this.baseManageService
			.getGridData(this.skillCode.toString(), this.condition).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x;
					this.gridDataBase = _.cloneDeep(x);
					if (!!this.fileGrid) {
						this.fileGrid.setData(this.gridData);
						this.fileGrid.gridApi.sizeColumnsToFit();
						this.fileGrid.gridApi.forEachNode((node) => {
							node.setSelected(node.data.isSelected == 1);
						});
					}
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	onClear() {
		this.condition = {
			department: "",
			office: "",
			busyo: "",
			mode: "-1",
		};
	}

	/** 確定ボタン */
	onConfirm() {
		let selected = this.fileGrid.gridApi.getSelectedNodes();
		let countSkill = selected.length;
		let busyoNm;		
		if (!!this.fileGrid) {
			const filteredBaseData = this.gridDataBase.filter(
				(v) => !!v.isSelected
			);
			const modifyGridData: BaseManageList[] = this.fileGrid.gridApi.getSelectedRows();
			const regBaseCode = modifyGridData
				.filter(
					(v) =>
						!filteredBaseData.some(
							(v2) => v2.busyoCode == v.busyoCode
						)
				)
				.map((v) => v.busyoCode);
			const rmvBaseCode = filteredBaseData
				.filter(
					(v) =>
						!modifyGridData.some(
							(v2) => v2.busyoCode == v.busyoCode
						)
				)
				.map((v) => v.busyoCode);
			
			if(countSkill == 1){
				busyoNm =  selected[0].data.busyoName;
			}
			this.navigateClick({skillCode : this.skillCode.toString(),regBaseCode,rmvBaseCode, countSkill,busyoNm});
			this.onOK();
			//this.updateSkills.emit(this.data = [{skillCode : this.skillCode.toString(),regBaseCode,rmvBaseCode}]);
			// this.baseManageService
			// 	.saveBaseData(
			// 		this.skillCode.toString(),
			// 		regBaseCode,
			// 		rmvBaseCode
			// 	)
			// 	.take(1)
			// 	.finally(() => {
			// 		this.loadingService.hideLoading();
			// 	})
			// 	.subscribe(
			// 		(x) => {
			// 			this.messageService
			// 				.open(
			// 					this.translateService.instant(
			// 						"dialogs.baseManage.title"
			// 					),
			// 					this.translateService.instant("message.I006"),
			// 					0,
			// 					1
			// 				)
			// 				.take(1)
			// 				.subscribe((v) => {
			// 					this.onOK();
			// 				});
			// 		},
			// 		(error) => {
			// 			console.error(error);
			// 			this.loadingService.hideLoading();
			// 			this.errorService.showBackEndError(error);
			// 		}
			// 	);
				super.hide();
		}
	}

	/** 閉じるボタン*/
	onClose() {
		super.hide();
		super.ngOnDestroy();
	}
}
