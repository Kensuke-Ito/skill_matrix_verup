import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { DialogService } from "@cfw/service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";

import { Mst } from "@app/data/mst";

import { checkTargetSearchCondition } from "@app/data/check-target/check-target-search-condition";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス

@Component({
    selector: 'check-target-search',
    templateUrl: './check-target-search.component.html',
	styleUrls: ["./check-target-search.component.css"]
})
export class checkTargetSearchComponent implements OnInit {
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() officeMst: MstChild[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() busyoMst: MstChild[] = [];
	/** 分類コンボボックスデータ */
	@Input() clsMst: Mst[] = [];
	/** 機種コンボボックスデータ */
	@Input() modelMst: Mst[] = [];
	/** 完了・未完了選択コンボボックスデータ */
	@Input() isCompleted: Mst[] = [];

	@Input() lcList: Mst[] = [];

	@Output() changeLinkedCond: EventEmitter<checkTargetSearchCondition> = new EventEmitter<checkTargetSearchCondition>();
	@Output() search: EventEmitter<checkTargetSearchCondition> = new EventEmitter<checkTargetSearchCondition>();

	/** 検索条件Data */
	searchCondition: checkTargetSearchCondition = {
		department: "",
		office: "",
		busyo: "",
		evalUsrid: "",
		evalUsrnm: "",
		usrid: "",
		usrnm: "",
		cls: "",
		model: "",
		isCompleted: "-1",
		lcCode : ""
	};


	constructor(
		private translateService: TranslateService,
		private dialogService: DialogService,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,

	) {}


	ngOnInit() {
	}

	/** 部門プルダウンメニュー変更 */
	onChangeLinkedCond() {
		this.changeLinkedCond.emit(this.searchCondition);
	}

	/** 検索ボタン押下 */
	onSearch() {
		this.search.emit(this.searchCondition);
	}


	/** クリアボタン押下 */
	onClear(){
		this.searchCondition = {
			department: "",
			office: "",
			busyo: "",
			evalUsrid: "",
			evalUsrnm: "",
			usrid: "",
			usrnm: "",
			cls: "",
			model: "",
			isCompleted: "-1",
			lcCode : ""
		};
		
	}

}
